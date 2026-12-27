const { defineConfig, devices } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './toolkit/tests', timeout: 90000, workers: 1, reporter: [['list'], ['html',{open:'never'}]],
  use: { baseURL: 'http://127.0.0.1:8799', screenshot:'only-on-failure', trace:'retain-on-failure',
    launchOptions: { args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader'] } },
  projects: [
    {name:'desktop',use:{...devices['Desktop Chrome'],viewport:{width:1280,height:720}}},
    {name:'mobile',use:{...devices['Pixel 7'],viewport:{width:844,height:390},screen:{width:844,height:390}}}
  ],
  webServer:{command:'node toolkit/server.cjs',url:'http://127.0.0.1:8799',reuseExistingServer:false,timeout:30000}
});