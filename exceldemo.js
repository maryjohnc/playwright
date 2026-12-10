//import exceljs
const Exceljs=require("exceljs")
async function writeExcelFile(filepath,selectvalue,changevalue)
{
    const workbook=new Exceljs.Workbook() //workbook object created
    await workbook.xlsx.readFile(filepath)// change all \ to /
    const worksheet=workbook.getWorksheet("Sheet1") //worksheet object created
    let output=await readExcelFile(worksheet,selectvalue)
    let cell=worksheet.getCell(output.row,output.col+2) //col+2 because we need to edit the column 'office'
    cell.value=changevalue
    await workbook.xlsx.writeFile(filepath)
    console.log("value changed")
}
async function readExcelFile(worksheet,selectvalue)
{
    let output={row:-1,col:-1} //object 'output' is declared
    worksheet.eachRow((row,rownumber)=>{
        row.eachCell((cell,colnumber)=>{
            //console.log(cell.value)
            if(cell.value===selectvalue)
            {
                output.row=rownumber
                output.col=colnumber
            }
        })
    })
    return output
}
writeExcelFile("C:/Users/ASUS/Downloads/Obsqura Testing.xlsx","Bradley Greer","New York")