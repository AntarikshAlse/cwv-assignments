

function PascalTraingle(rows: number){
    let result = [[1]];

    for(let i=1; i<=rows - 1;i++){
        let row = [1]; // 1st column = 1
        let prevRow = result[i-1]

        for(let j=1; j<i;j++){
            // sum of 2 columns above in previous row 

            // prev col + current col
            let current =  prevRow[j-1] +  prevRow[j]
            row.push(current)
        }

        row.push(1) // last column = 1
        result.push(row)
    }
    return result;

}

console.log(PascalTraingle(5))

// [[1],[1,1],[1,2,1],[1,3,3,1]]


/*  
// Binomial coeff. - nCr = n*(n-1)*(n-2)...(r terms) / 1*2*..........*(r-2)*(r-1)*r

function getRow(rowIndex) {
  const row = [1];
  let val = 1;

  for (let col = 1; col <= rowIndex; col++) {
    val = (val * (rowIndex - col + 1)) / col;
    row.push(val);
  }

  return row;
} */
