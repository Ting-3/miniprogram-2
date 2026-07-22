App({
  onLaunch() {
    if (!wx.getStorageSync("collectMovie")) {
      wx.setStorageSync("collectMovie", [])
    }
    // 启动读取登录信息（缺失这行会导致刷新后登录失效）
    const saveUser = wx.getStorageSync('userInfo')
    if(saveUser){
      this.globalData.userInfo = saveUser
    }
  },
  globalData:{
    userInfo: null
  }
})