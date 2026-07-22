Page({
  data: {
      movieData: [],
      filteredData: [],
  },

  onLoad() {
      // 从 data.js 导入数据
      const movieData = require('../../utils/data.js').movieData || [];
      this.setData({
          movieData: movieData,
          filteredData: movieData,
      });
  },

  // 搜索功能
  onSearchInput(e) {
      const keyword = e.detail.value.trim().toLowerCase();
      const { movieData } = this.data;

      if (!keyword) {
          this.setData({ filteredData: movieData });
          return;
      }

      const filtered = movieData.filter(item =>
          item.name.toLowerCase().includes(keyword)
      );
      this.setData({ filteredData: filtered });
  },

  // ⭐ 点击跳转到详情页
  goToDetail(e) {
      const id = e.currentTarget.dataset.id;
      wx.navigateTo({
          url: `/pages/movieDetail/movieDetail?id=${id}`
      });
  },
});