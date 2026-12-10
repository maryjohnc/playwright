const config=({
  testDir:"./tests",
  timeout:60*1000,
  expect:{
    timeout:30*1000 //timeout for assertion when error occurs
  },
  reporter:"html",
  use:{
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on'
  }
})
module.exports=config