const { devices } = require("@playwright/test")

const config=({
  testDir:"./tests",
  retries:1,
  workers:2,
  timeout:60*1000,
  expect:{
    timeout:30*1000 //timeout for assertion when error occurs
  },
  reporter:"html",
  projects:[
    {
      name:'Safari',
  use:{
    browserName:"webkit",
    headless:true,
    screenshot:'only-on-failure',
    video:'on',
    trace:'on'
  }
},
   {
      name:'Chrome',
  use:{
    browserName:"chromium",
    headless:false,
    screenshot:'on',
    video:'on',
    trace:'on',
    //viewport:{width:720,height:720},
    //...devices['iPhone 11'],
    ignoreHttpsErrors:true, //to ignore SSL errors
    Permissions:['geolocation']//allows the site to know our location
  }
}
]
})
module.exports=config