// pages/movieDetail/movieDetail.js
Page({
  data: {
      movie: {},
      isCollect: false,  // 添加收藏状态
      collectId: null    // 添加影片id
  },

  onLoad(options) {
      // 获取传递过来的 id
      const id = parseInt(options.id);
      
      // 导入数据
      const movieData = require('../../utils/data.js').movieData || [];
      
      // 根据 id 查找对应的影片
      const movie = movieData.find(item => item.id === id);
      
      if (movie) {
          this.setData({ 
              movie: movie,
              collectId: id  // 保存id
          });
          // 检查是否已收藏
          this.checkCollectStatus(id);
      } else {
          wx.showToast({
              title: '未找到影片',
              icon: 'none'
          });
      }
  },

  // ⭐ 新增：检查收藏状态
  checkCollectStatus(id) {
      const collectList = wx.getStorageSync('collectList') || [];
      const isCollect = collectList.some(item => item.id === id);
      this.setData({ isCollect: isCollect });
  },

  // ⭐ 新增：切换收藏
  toggleCollect() {
      const { movie, isCollect, collectId } = this.data;
      
      if (isCollect) {
          this.removeCollect(collectId);
      } else {
          this.addCollect(movie);
      }
  },

  // ⭐ 新增：添加收藏
  addCollect(movie) {
      let collectList = wx.getStorageSync('collectList') || [];
      
      const exist = collectList.some(item => item.id === movie.id);
      if (exist) {
          wx.showToast({
              title: '已收藏',
              icon: 'none'
          });
          return;
      }

      collectList.push(movie);
      wx.setStorageSync('collectList', collectList);
      
      this.setData({ isCollect: true });
      wx.showToast({
          title: '收藏成功',
          icon: 'success'
      });
  },

  // ⭐ 新增：取消收藏
  removeCollect(id) {
      let collectList = wx.getStorageSync('collectList') || [];
      collectList = collectList.filter(item => item.id !== id);
      wx.setStorageSync('collectList', collectList);
      
      this.setData({ isCollect: false });
      wx.showToast({
          title: '已取消收藏',
          icon: 'success'
      });
  }
});