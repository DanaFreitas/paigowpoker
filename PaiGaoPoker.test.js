import { describe, expect, test, bench, describe } from "vitest";
import {sum, GiveCardsSuits} from './PaiGaoPoker.js'




test('Are there multiple cards being made', () => {
 expect(GiveCardsSuits()).toBe(["H","D","C","S"])
 })


 