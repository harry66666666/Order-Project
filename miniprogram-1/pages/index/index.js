Page({
  data: {
    banners:[
      {
        id: 1,
        imageUrl: '/images/1.png',
        linkUrl: '/pages/promotion/promotion?id=1'
      },
      {
        id: 2, 
        imageUrl: '/images/2.png',
        linkUrl: '/pages/promotion/promotion?id=2'
      },
      {
        id: 3,
        imageUrl: '/images/3.png',
        linkUrl: '/pages/promotion/promotion?id=3'
      }
    ],
    categories: [
      { id: 1, name: '香喷炒菜', icon: '/images/chaocai4.jpg' },
      { id: 2, name: '暖胃汤面', icon: '/images/mian2.jpeg' },
      { id: 3, name: '美味小吃', icon: '/images/xiaochi.jpg' },
      { id: 4, name: '饮品甜点', icon: '/images/tiandian.jpg' }
    ],
    recommendFoods: [
      { id: 101, name: '红烧牛肉', price: 28, image: '/images/hongshaoniu.jpeg' },
      { id: 102, name: '香菇鸡面', price: 32, image: '/images/mian2.jpeg' },
      { id: 103, name: '地三鲜', price: 45, image: '/images/disanxian.jpeg' },
      { id: 104, name: '杨枝甘露', price: 18, image: '/images/yangzhi.jpg' }
    ]
  },
  onBannerTap: function(e) {
    const url = e.currentTarget.dataset.url;
    if(url) {
      wx.navigateTo({
        url: url
      });
    }
  },
  navigateToMenu: function() {
    wx.switchTab({
      url: '/pages/menu/menu'
    });
  },
  navigateToOrder: function() {
    wx.switchTab({
      url: '/pages/order/order'
    });
  }
});