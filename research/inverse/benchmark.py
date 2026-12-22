# Copyright (c) 2026 Benjamin Jason Ortlip and WhiteRabbitGeometry.
# SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
"""Reproducible bounded inversion tests. SymPy is used only by the forward reference generator."""
import csv, json, random, statistics, time, platform, math
from pathlib import Path
from sympy import factorint
from inverse import invert, is_prime64, MAX64, iroot, wheel
OUT=Path(__file__).parent
rng=random.Random(17288)
def forward(p,m=6):
    factors={}
    for n in (p-1,p+1):
        for l,e in factorint(n).items():factors[int(l)]=factors.get(int(l),0)+int(e)
    F=A=1
    for l,e in factors.items():F*=l**(e%m);A*=l**(e//m)
    assert F*A**m==p*p-1
    return F,A
def random_prime(bits):
    while True:
        p=rng.getrandbits(bits)|(1<<(bits-1))|1
        if is_prime64(p):return p
def structured(target):
    # Deliberate large missing multipliers, not representative random inputs.
    for k in range(1,30000):
        p=k*target**6+1
        if p>MAX64:return None
        if is_prime64(p):return p
    return None
def time_call(fn):
    t=time.perf_counter_ns();r=fn();return r,(time.perf_counter_ns()-t)/1e6
def main():
    samples=[("random-"+str(bits),random_prime(bits)) for bits in (16,32,48,64) for _ in range(64)]
    for target in (2,3,5,7,11,13,17,31,47,64,97,127,257,512,1024):
        p=structured(target)
        if p:samples.append(("forced-"+str(target),p))
    samples.extend(("known",p) for p in (2,3,7,17,31,97,577,18446744073709551557))
    rows=[]
    for kind,p in samples:
        (F,A),forward_ms=time_call(lambda:forward(p))
        r,inv_ms=time_call(lambda:invert(F))
        raw,raw_ms=time_call(lambda:invert(F,use_wheel=False))
        assert r.prime==raw.prime==p and r.multiplier==raw.multiplier==A,(p,F,A,r,raw)
        rows.append(dict(kind=kind,p=p,F=F,A=A,bound=r.lift_bound,checks=r.square_checks,raw_checks=raw.square_checks,composite_squares=r.composite_squares,forward_ms=forward_ms,inverse_ms=inv_ms,plain_ms=raw_ms))
    with open(OUT/"results.csv","w",newline="") as f:
        w=csv.DictWriter(f,fieldnames=rows[0].keys());w.writeheader();w.writerows(rows)
    rnd=[r for r in rows if r["kind"].startswith("random")]
    hard=[r for r in rows if r["kind"].startswith("forced")]
    def stats(group):
        return dict(n=len(group),A1=sum(r["A"]==1 for r in group),A_le_2=sum(r["A"]<=2 for r in group),max_A=max(r["A"] for r in group),max_checks=max(r["checks"] for r in group),median_checks=statistics.median(r["checks"] for r in group),median_inverse_ms=statistics.median(r["inverse_ms"] for r in group),median_forward_ms=statistics.median(r["forward_ms"] for r in group),max_inverse_ms=max(r["inverse_ms"] for r in group))
    # Negative controls: F=2 is m-power-free; complete search within the uint64 range.
    inv,ms=time_call(lambda:invert(2))
    raw,rawms=time_call(lambda:invert(2,use_wheel=False))
    assert inv.prime==raw.prime
    summary=dict(python=platform.python_version(),platform=platform.platform(),random_seed=17288,random=stats(rnd),forced=stats(hard),total=len(rows),all_recovered=True,largest_multiplier_example=max(rows,key=lambda r:r["A"]),negative_control=dict(F=2,wheel=inv.__dict__,wheel_ms=ms,plain=raw.__dict__,plain_ms=rawms),absolute_uint64_lift_bound=iroot(MAX64**2-1,6),square_free_minimum_bound=iroot((MAX64**2-1)//2,6))
    (OUT/"summary.json").write_text(json.dumps(summary,indent=2)+"\n")
    print(json.dumps(summary,indent=2))
if __name__=="__main__":main()
