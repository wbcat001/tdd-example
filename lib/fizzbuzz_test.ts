import { strict as assert } from "assert";
import FizzBuzz from "./FizzBuzz";

describe("FizzBuzz", () => {
    let fizzBuzz: FizzBuzz;
    beforeEach(() => {
        fizzBuzz = new FizzBuzz();
    });

    describe("convertメソッドは数を文字列に変換する", () => {
        describe("3の倍数の時は", () => {
            it("文字列Fizzを返すべき", () => {
                assert.equal(fizzBuzz.convert(3), "Fizz");
            });
        });

        describe("5の倍数の時は", () => {
            it("文字列Buzzを返すべき", () => {
                assert.equal(fizzBuzz.convert(5), "Buzz");
            });
        });

        describe("15の倍数の時は", () => {
            it("文字列FizzBuzzを返すべき", () => {
                assert.equal(fizzBuzz.convert(15), "FizzBuzz");
            });
        });

        describe("その他の数のときは数を文字列に変換する", () => {
            describe("1を渡すと", () => {
                it("文字列1を返すべき", () => {
                    assert.equal(fizzBuzz.convert(1), "1");
                });
            });

            describe("2を渡すと", () => {
                it("文字列2を返すべき", () => {
                    assert.ok(fizzBuzz.convert(2) === "2");
                });
            });
        });
    });
});
