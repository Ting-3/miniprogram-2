const { bannerList, movieData } = require("../../utils/data.js")

Page({
  data: {
    bannerList,
    navList: [
      { type: "all", name: "全部" },
      { type: "科幻", name: "科幻" },
      { type: "剧情", name: "剧情" },
      { type: "喜剧", name: "喜剧" },
      { type: "爱情", name: "爱情" }
    ],
    showMovieList: [],  // 改为空数组
    allMovieList: movieData,  // 保存所有数据
    searchVal: "",
    currentType: "all"  // 记录当前选中的分类
  },

  onLoad() {
    // 只加载前4部
    this.setData({
      showMovieList: movieData.slice(0, 4)
    })
  },

  // 搜索电影
  inputSearch(e) {
    let keyword = e.detail.value
    let filterList = this.data.allMovieList.filter(item => 
      item.name.includes(keyword)
    )
    this.setData({
      searchVal: keyword,
      showMovieList: filterList
    })
  },

  // 分类筛选
  tapNav(e) {
    let type = e.currentTarget.dataset.type
    let filterList = []
    
    if (type === "all") {
      filterList = this.data.allMovieList  // 全部显示所有
    } else {
      filterList = this.data.allMovieList.filter(item => 
        item.type.includes(type)
      )
    }
    
    this.setData({ 
      showMovieList: filterList,
      currentType: type
    })
  },

  // 下拉刷新
  onPullDownRefresh() {
    wx.showLoading({ title: "刷新推荐中..." })
    setTimeout(() => {
      this.setData({
        showMovieList: this.data.allMovieList.slice(0, 4),  // 重置为4部
        searchVal: "",
        currentType: "all"
      })
      wx.hideLoading()
      wx.stopPullDownRefresh()
    }, 800)
  },

  // 跳转详情页
  goDetail(e) {
    let id = e.currentTarget.dataset.id
    wx.navigateTo({
      url: `/pages/movieDetail/movieDetail?id=${id}`
    })
  },

  // 跳转到电影库（新增）
  goToMovieLibrary() {
    wx.navigateTo({
      url: '/pages/movieList/movieList'
    })
  }
})