# Copyright (c) 2026 Benjamin Jason Ortlip and WhiteRabbitGeometry.
# SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
"""Exact bounded inverse of the power-free prime projection.

No factorization or external dependency. Deterministic primality classification
is limited to unsigned 64-bit inputs. An optional residue wheel skips only
multipliers that cannot produce a square.
"""
from math import isqrt
from itertools import product
from dataclasses import dataclass
import argparse, json

MAX64=(1<<64)-1
BASES=(2,325,9375,28178,450775,9780504,1795265022)
SMALL=(2,3,5,7,11,13,17,19,23,29,31,37,41,43,47)

def is_prime64(n):
    if not 0<=n<=MAX64: raise ValueError("Primality range is unsigned 64-bit.")
    if n<2:return False
    for p in SMALL:
        if n==p:return True
        if n%p==0:return False
    d=n-1;s=0
    while d%2==0:d//=2;s+=1
    for a in BASES:
        if a%n==0:continue
        x=pow(a,d,n)
        if x in (1,n-1):continue
        for _ in range(s-1):
            x=x*x%n
            if x==n-1:break
        else:return False
    return True

def iroot(n,k):
    """Return floor(n**(1/k)) without floating-point arithmetic."""
    if n<0 or k<1:raise ValueError("invalid root")
    if n<2:return n
    lo,hi=0,1<<((n.bit_length()+k-1)//k)
    while lo<hi:
        mid=(lo+hi+1)//2
        if mid**k<=n:lo=mid
        else:hi=mid-1
    return lo

def wheel(F,m,moduli=(7,13,19)):
    M=1;R=[0]
    for q in moduli:
        squares={x*x%q for x in range(q)}
        allowed={t for t in range(q) if (F*pow(t,m,q)+1)%q in squares}
        R=[r+i*M for r in R for i in range(q) if (r+i*M)%q in allowed]
        M*=q
    return M,sorted(R)

@dataclass
class Result:
    prime:int|None
    multiplier:int|None
    square_checks:int
    prime_checks:int
    composite_squares:int
    lift_bound:int
    reason:str

def invert(F,B=MAX64,m=6,use_wheel=True,prefix=32):
    """Return first prime solution of p² = F a^m + 1, 2<=p<=B.

    If F is mth-power-free, all such solutions have K_m(p²-1)=F.
    Even m>=6 gives uniqueness by the stated projection theorem.
    This routine does not independently verify that F is power-free.
    If F may be noncanonical, verify it separately. For canonical input an
    exhausted search proves no preimage in the stated bound.
    """
    if not isinstance(F,int) or F<=0 or not isinstance(B,int) or not 2<=B<=MAX64 or m<6 or m%2:raise ValueError("Need positive F, 2<=B<=2^64-1 and even m>=6")
    limit=iroot((B*B-1)//F,m)
    if limit==0:return Result(None,None,0,0,0,0,"too_large")
    if isqrt(F)**2==F:return Result(None,None,0,0,0,limit,"square_F_impossible")
    checks=primes=composites=0
    def candidates():
        if not use_wheel:
            yield from range(1,limit+1);return
        yield from range(1,min(prefix,limit)+1)
        if limit<=prefix:return
        M,R=wheel(F,m)
        for base in range((prefix+1)//M*M,limit+1,M):
            for r in R:
                a=base+r
                if prefix<a<=limit:yield a
    for a in candidates():
        checks+=1
        t=F*a**m+1;p=isqrt(t)
        if p*p==t:
            primes+=1
            if is_prime64(p):
                return Result(p,a,checks,primes,composites,limit,"prime_solution")
            composites+=1
    return Result(None,None,checks,primes,composites,limit,"exhausted")

if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fingerprint",type=int)
    parser.add_argument("--bound",type=int,default=MAX64)
    parser.add_argument("--power",type=int,default=6)
    parser.add_argument("--no-wheel",action="store_true")
    a=parser.parse_args()
    print(json.dumps(invert(a.fingerprint,a.bound,a.power,not a.no_wheel).__dict__,indent=2))
