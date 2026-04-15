import { IntergerClosedInterval } from "./IntergerClosedInterval"
import { strict as assert } from "assert"
   
describe("generate string", () => {
  const sut = new IntergerClosedInterval()
    test("二つの数値を受け取って文字列を返すか", () => {
        const intArray = sut.generateString(1, 2)

        expect(intArray).toBe("[1,2]")

    })
    test('二つの引数の数値の順番が大小の順番のときはErrorを返すこと',()=>{
        assert.throws(() => {
            sut.generateString(2,1)
        })

    })
})

describe("is Exist InInterger Closed Interval String", () => {

      const sut = new IntergerClosedInterval()
    test('引数の文字列配列の要素数が二つでないときは"error"を返すこと',()=>{
       
        
        
        assert.throws(() =>{
            sut.isExistInIntergerClosedIntervalString("[1,2,3]", 1)

        })
    })
    test('引数の文字列配列の要素数が数値でないときは"error"を返すこと', () => {
        
        assert.throws(() => {
            sut.isExistInIntergerClosedIntervalString('["iti","ni"]', 1)
        })
    })
    describe('指定した数が範囲に含まれるか判定する', () => {
  const sut = new IntergerClosedInterval()
        test("下端<=指定した数かつ指定した数<=上端のときtrueになる", () => {
            const result = sut.isExistInIntergerClosedIntervalString("[1,3]", 2)
            
            expect(result).toBe(true)
        })
        test('上端と指定した整数が等しい場合もtrueであること',()=>{
            const result = sut.isExistInIntergerClosedIntervalString("[1,3]", 3)
            
            expect(result).toBe(true)
        })
        test('下端と指定した整数が等しい場合もtrueであること',()=>{
            const result = sut.isExistInIntergerClosedIntervalString("[1,3]", 1)
            
            expect(result).toBe(true)
        })
        test('下端、上端、指定した数が負で条件を満たすときtrueになること',()=>{
            const result = sut.isExistInIntergerClosedIntervalString("[-3,-1]", -2)
            
            expect(result).toBe(true)
        })
        test('範囲外の数値を指定したときにfalseになること',()=>{
            const result = sut.isExistInIntergerClosedIntervalString("[1,3]", 5)
            
            expect(result).toBe(false)
        })
    })

})

describe("is Equal two InInterger Closed Interval String", () => {
  const sut = new IntergerClosedInterval()

    test("上端と下端が等しいときtrueであること", () => {
        const result = sut.isEqual("[1,3]", "[1,3]")

        expect(result).toBe(true)
    })

    test("上端と下端が等しくないときfalseであること", () => {
        const result = sut.isEqual("[1,4]", "[1,3]")

        expect(result).toBe(false)
    })

})
 
describe('is Contain two InInterger Closed Interval String',()=>{
     const sut = new IntergerClosedInterval()
    test('区間が完全に含むときtrueをかえす',()=>{
        const result = sut.isContain("[2,3]","[1,4]")

        expect(result).toBe(true)
    })

    test('区間が完全に含まないときfalseをかえす',()=>{
        const result = sut.isContain("[1,3]","[3,5]")

        expect(result).toBe(false)
    })
})


describe('validation test',()=>{
    const sut = new IntergerClosedInterval()

    test('要素が二つであるときtrueを返す',()=>{
        const result = sut.isTwoLength("[1,3]")

        expect(result).toBe(true)
    })
    test('要素が二つででないときfalseを返す',()=>{
        const result = sut.isTwoLength("[1,3,4]")

        expect(result).toBe(false)
    })

    test('要素が数値であるときはtrueを返す', () =>{
        const result = sut.isNumArray("[1,3]")

        expect(result).toBe(true)
    })


    test('要素が数値でないときfalseを返す', () =>{
        const result = sut.isNumArray('["a","b"]')

        expect(result).toBe(false)
    })
})