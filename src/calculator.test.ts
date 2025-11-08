import { isEven, Divide, Percentage, Multiply, Substruct, Add } from "./calculator";

describe('calculator', () => {
    test('There_are_even_number_Number_IsEven_true', () => {
        expect(isEven(4)).toBe(true);
    });

    test('ThereAreOddNumber_numberIsEven_False', () => {
        expect(isEven(5)).toBe(false)
    })

    test ('ThereAreTwoNumbers_TryDivideByZero_ShouldThrowError', () => {
        expect(() => Divide(10, 0)).toThrow("На ноль делить нельзя")
    })

    test ('testPercentageMin', () => {
        expect(() => Percentage(10, -1)).toThrow("Prec должен быть больше 0")
    })

    test ('testPercentageMax', () => {
        expect(() => Percentage(10, 101)).toThrow("prec должен быть меньше 100")
    })

    test ('testPercentage_True', () => {
        expect(Percentage(10, 10)).toBe(1)
    })

    test ('TestMultiply', () => {
        expect(Multiply(10, 2)).toBe(20)
    })

    test ('TestSubstruct', () => {
        expect(Substruct(10, 8)).toBe(2)
    })

    test ('testAdd', () => {
        expect(Add(10, 5)).toBe(15)
    })

    test.each([
    [1, 2, 3],
    [5, 5, 10],
    [-1, 1, 0],
])('Add(%i, %i) should return %i', (a, b, expected) => {
    expect(Add(a, b)).toBe(expected);
});


});


export {}