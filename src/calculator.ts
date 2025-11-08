export const Add = (first:number, second:number) => {
    return first + second;
}

export const Substruct = (first:number, second: number) => {
    return first - second;
}

export const Multiply = (first:number, second:number) => {
    return first * second;
}

export const Divide = (first:number, second:number) => {
    if(second === 0)
        throw new Error("На ноль делить нельзя");

    return first / second;
}

export const isEven = (value:number) => {
    return value% 2 === 0;
}

export const Percentage = (value:number, Percentage:number) => {
    if(Percentage < 0)
        throw new Error("Prec должен быть больше 0")
    if(Percentage > 100)
        throw new Error("prec должен быть меньше 100")

    return value * Percentage / 100
}