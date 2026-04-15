export class IntergerClosedInterval {
    /**
     * 
     * @param i 下端
     * @param j 上端
     * @returns 
     */
    public generateString(low: number, high: number) {
        if(high<low){
            throw new Error("大小の順番を正しくしてください")
        }

        return `[${low},${high}]`
    }

    public isExistInIntergerClosedIntervalString(range: string, target: number){

        if (!this.isTwoLength(range)){
            throw Error('要素が2つではありません')
        }
        if (!this.isNumArray(range)){
            throw Error('要素が数値ではありません')
        }
        const intArray = JSON.parse(range)
        
        if (intArray[0] <= target && target <= intArray[1]){
            return true
        }
        return false
    }

    public isEqual(range1: string, range2: string){
        if (!this.isTwoLength(range1)){
            throw Error('要素が2つではありません')
        }
        if (!this.isTwoLength(range2)){
            throw Error('要素が2つではありません')
        }

        if (!this.isNumArray(range1)){
            throw Error('要素が数字ではありません')
        }
        if (!this.isNumArray(range2)){
            throw Error('要素が数字ではありません')
        }

        const intArray1: number[] = JSON.parse(range1)
        const intArray2: number[] = JSON.parse(range2)

        if (intArray1[0] === intArray2[0] && intArray1[1] === intArray2[1]) {
            return true
        }
        return false
    }

    public isContain(range1: string, range2: string){
        if (!this.isTwoLength(range1)){
            throw Error('要素が2つではありません')
        }
        if (!this.isTwoLength(range2)){
            throw Error('要素が2つではありません')
        }

        if (!this.isNumArray(range1)){
            throw Error('要素が数字ではありません')
        }
        if (!this.isNumArray(range2)){
            throw Error('要素が数字ではありません')
        }
        const intArray1: number[] = JSON.parse(range1)
        const intArray2: number[] = JSON.parse(range2)

        if(intArray1[0]<=intArray2[0] && intArray2[1]<=intArray1[1]){
            return true
        }
         if(intArray2[0]<=intArray1[0] && intArray1[1]<=intArray2[1]){
            return true
        }
        return false
    }

    public isTwoLength(range: string){
        const intArray: number[] = JSON.parse(range)

        if(intArray.length !== 2){
            return false
        }
        return true
    }

    public isNumArray(range:string){
        const intArray: number[] = JSON.parse(range)

        if(typeof intArray[0] !== 'number' || typeof intArray[1] !== 'number'){
            return false
        } 
        return true
    }


}