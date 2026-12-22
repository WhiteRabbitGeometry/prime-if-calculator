# Copyright (c) 2026 Benjamin Jason Ortlip and WhiteRabbitGeometry.
# SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
import unittest
from math import gcd
from inverse import invert, iroot, wheel, MAX64, is_prime64

class InverseTests(unittest.TestCase):
    def test_examples(self):
        for F,p,A in ((3,2,1),(288,17,1),(15,31,2),(147,97,2),(5202,577,2)):
            r=invert(F)
            self.assertEqual(r.prime,p)
            self.assertEqual(r.multiplier,A)
            self.assertEqual(F*A**6+1,p*p)
        self.assertEqual(invert(15).composite_squares,1)

    def test_bounds(self):
        self.assertEqual(iroot(MAX64**2-1,6),2642245)
        self.assertEqual(invert(147,B=96).prime,None)
        self.assertEqual(invert(147,B=97).prime,97)
        self.assertEqual(invert(4).reason,"square_F_impossible")
        self.assertEqual(invert(288,B=16).reason,"too_large")

    def test_wheel_sound(self):
        for F in (2,3,8,15,147,288,5202):
            M,R=wheel(F,6)
            S=set(R)
            from math import isqrt
            for a in range(1,5000):
                y=F*a**6+1
                if isqrt(y)**2==y:self.assertIn(a%M,S)
    def test_side_information_not_blind(self):
        # Toy illustration, not a factoring algorithm with N as sole input.
        p,q=31,97;N=p*q;F=15
        r=invert(F,B=N)
        self.assertEqual(r.prime,p)
        self.assertEqual(N//p,q)
        # Every divisor F_N of N²−1 is necessarily coprime to N.
        self.assertEqual(gcd(N,N*N-1),1)
        self.assertEqual(gcd(N,F),1)

    def test_prime_range(self):
        self.assertTrue(is_prime64(18446744073709551557))
        self.assertFalse(is_prime64(MAX64))
        with self.assertRaises(ValueError):is_prime64(MAX64+1)

if __name__=="__main__":unittest.main()
