console.log('index page.js on init invoke')

App({
  globalData: {},
  onCreate(options) {
    console.log('app on create invoke')
  },

  onDestroy(options) {
    console.log('app on destroy invoke')
  }
})