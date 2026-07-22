// pages/mine/mine.js
const app = getApp()
Page({
  data: {
    userInfo: null,
    collectList: []
  },
  
  onLoad() {
    console.log('===== onLoad =====');
    const list = wx.getStorageSync('collectList') || [];
    console.log('onLoad 数据：', list);
    
    this.setData({
      userInfo: app.globalData.userInfo,
      collectList: list
    });
  },
  
  onShow() {
    console.log('===== onShow =====');
    const list = wx.getStorageSync('collectList') || [];
    console.log('onShow 数据：', list);
    console.log('数据长度：', list.length);
    
    this.setData({
      userInfo: app.globalData.userInfo,
      collectList: list
    });
    
    console.log('setData 后 collectList：', this.data.collectList);
  },
  
  // 微信登录核心方法
  wxLogin() {
    wx.login({
      success: loginRes => {
        wx.getUserProfile({
          desc: '展示头像昵称',
          success: res => {
            const user = res.userInfo
            getApp().globalData.userInfo = user
            wx.setStorageSync('userInfo', user)
            this.setData({ userInfo: user })
            wx.showToast({title:'登录成功'})
            setTimeout(()=>wx.navigateBack(),1000)
          },
          fail: () => {
            wx.hideLoading()
            wx.showToast({ title: '你拒绝了授权', icon: 'none' })
          }
        })
      },
      fail: () => {
        wx.hideLoading()
        wx.showToast({ title: '登录失败', icon: 'none' })
      }
    })
  },
  
  // 退出登录
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: res => {
        if (res.confirm) {
          app.globalData.userInfo = null
          wx.removeStorageSync('userInfo')
          this.setData({ userInfo: null })
          wx.showToast({ title: '已退出登录' })
        }
      }
    })
  },
  
  // 跳转到电影详情
  goToDetail(e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/movieDetail/movieDetail?id=${id}`
    });
  }
})