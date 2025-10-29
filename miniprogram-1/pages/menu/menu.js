Page({
  data: {
    activeCategory: 'recommend', // 当前选中分类
    scrollToId: 'recommend',    // 滚动到的分类ID
    totalCount: 0,              // 购物车商品数量
    totalPrice: 0,              // 购物车总价
    categoryTops: [],           // 存储每个分类的顶部位置
    currentScrollTop: 0,        // 当前滚动位置
    cartItems: {},              // 购物车中的商品
    
    // 分类数据
    categories: [
      { id: 'recommend', name: '今日推荐'},
      { id: 'stirfry', name: '新鲜现炒', tag: '新鲜现炒'},
      { id: 'noodle', name: '暖胃汤面', tag: '热卖' },
      { id: 'snack', name: '美味小吃', tag: '新' },
      { id: 'drink', name: '饮品', tag: '冰爽' }
    ],
    
    // 菜品数据
    foods: [
      {
        categoryId: 'recommend',
        categoryName: '今日推荐',
        subtitle: '满满锅气 · 主厨精选',
        items: [
          {
            id: 201,
            name: '清蒸大闸蟹',
            description: '阳澄湖直供，蟹黄饱满，现蒸现吃',
            price: 66.6,
            originalPrice: 88.8,
            image: '/images/xie.jpg',
            tag: '招牌'
          },
          {
            id: 202,
            name: '蒜蓉粉丝扇贝',
            description: '大连鲜活扇贝，蒜香浓郁，粉丝入味',
            price: 38.5,
            image: '/images/shanbei.jpeg',
            tag: '新品'
          },
          {
            id: 203,
            name: '红烧肉',
            description: '精选五花三层，文火慢炖4小时',
            price: 58.0,
            originalPrice: 68.0,
            image: '/images/hongshaorou.jpeg',
            tag: '必点'
          },
          {
            id: 204,
            name: '宫保鸡丁',
            description: '传统川味，鸡腿肉制作，花生酥脆',
            price: 45.0,
            image: '/images/gongbao.jpeg',
            tag: '热销'
          },
        ]
      },
      {
        categoryId: 'stirfry',
        categoryName: '新鲜现炒',
        subtitle: '新鲜时令 · 猛火爆炒',
        items: [
          {
            id: 401,
            name: '青椒牛肉',
            description: '新鲜黄牛肉，搭配本地青椒，锅气十足',
            price: 35.0,
            image: '/images/niurou.png',
            tag: '下饭'
          },
          {
            id: 402,
            name: '鱼香肉丝',
            description: '传统川味，酸甜微辣，肉丝嫩滑',
            price: 40.0,
            originalPrice: 45.0,
            image: '/images/yuxiangrousi.jpeg',
            tag: '经典'
          },
          {
            id: 403,
            name: '麻婆豆腐',
            description: '自制豆瓣酱，豆腐嫩而不碎',
            price: 30.0,
            image: '/images/doufu.jpeg',
            tag: '麻辣'
          },
          {
            id: 404,
            name: '回锅肉',
            description: '二刀肉制作，蒜苗香气扑鼻',
            price: 38.0,
            image: '/images/huiguorou.jpg',
            tag: '招牌'
          },
        ]
      },
      {
        categoryId: 'noodle',
        categoryName: '暖胃汤面',
        subtitle: '现煮浓汤 · 手工面条',
        items: [
          {
            id: 501,
            name: '西红柿鸡蛋面',
            description: '农家土鸡蛋，番茄现炒汤底',
            price: 25.0,
            image: '/images/mian1.jpeg',
            tag: '营养'
          },
          {
            id: 502,
            name: '担担面',
            description: '秘制麻辣酱，花生碎增香',
            price: 28.0,
            originalPrice: 32.0,
            image: '/images/dandan.jpeg',
            tag: '川味'
          },
          {
            id: 503,
            name: '刀削面',
            description: '师傅现场削制，筋道有嚼劲',
            price: 22.0,
            image: '/images/daoxiao.jpg',
            tag: '手工'
          },
          {
            id: 504,
            name: '香菇鸡面',
            description: '10年老鸡熬制浓汤',
            price: 30.0,
            image: '/images/mian2.jpeg',
            tag: '汤面'
          },
        ]
      },
      {
        categoryId: 'snack',
        categoryName: '美味小吃',
        subtitle: '手工制作 · 现点现做',
        items: [
          {
            id: 601,
            name: '炸鸡块',
            description: '鸡腿肉腌制，外酥里嫩多汁',
            price: 18.0,
            originalPrice: 22.0,
            image: '/images/zhaji.jpeg',
            tag: '爆款'
          },
          {
            id: 602,
            name: '虾球',
            description: '整虾制作，Q弹爽口',
            price: 22.0,
            image: '/images/xiaqiu.jpeg',
            tag: '海鲜'
          },
          {
            id: 603,
            name: '薯条',
            description: '现切现炸，三种口味可选',
            price: 15.0,
            image: '/images/shutiao.jpg',
            tag: '零食'
          },
          {
            id: 604,
            name: '鸡翅',
            description: '秘制腌料，蜜汁/麻辣双味',
            price: 20.0,
            image: '/images/jichi.jpeg',
            tag: '热门'
          },
        ]
      },
      {
        categoryId: 'drink',
        categoryName: '饮品',
        subtitle: '清凉解暑 · 现调现做',
        items: [
          {
            id: 701,
            name: '珍珠奶茶',
            description: '台湾红茶底，黑糖珍珠每日现煮',
            price: 18.0,
            image: '/images/naicha.jpg',
            tag: '招牌'
          },
          {
            id: 702,
            name: '橙汁',
            description: '鲜果现榨，不加水不加糖',
            price: 15.0,
            originalPrice: 18.0,
            image: '/images/chengzhi.jpg',
            tag: '鲜榨'
          },
          {
            id: 703,
            name: '可乐',
            description: '气泡足，口味爽',
            price: 10.0,
            image: '/images/kele.jpeg',
            tag: '畅饮'
          },
          {
            id: 704,
            name: '咖啡',
            description: '现磨咖啡豆，专业咖啡师调制',
            price: 20.0,
            image: '/images/kafei.jpg',
            tag: '现磨'
          },
        ]
      },
    ],
    scrollTop: 0 // 新增scrollTop数据
  },
  onLoad: function() {
    setTimeout(() => {
      this.calculateCategoryPositions();
    }, 300);
  },

  calculateCategoryPositions: function() {
    const query = wx.createSelectorQuery().in(this);
    const categoryTops = [];
    
    query.select('.food-list').boundingClientRect();
    
    this.data.foods.forEach(category => {
      query.select('#food-' + category.categoryId).boundingClientRect();
    });

    query.exec(res => {
      if (!res || res.length === 0) return;
      
      const containerRect = res[0];
      const categoryRects = res.slice(1);
      
      categoryRects.forEach(rect => {
        if (rect) {
          categoryTops.push(rect.top - containerRect.top);
        }
      });
      
      this.setData({ categoryTops });
    });
  },

  onScroll: function(e) {
    const scrollTop = e.detail.scrollTop;
    const { categoryTops, foods } = this.data;
    
    if (categoryTops.length === 0) return;
    
    let activeIndex = 0;
    for (let i = categoryTops.length - 1; i >= 0; i--) {
      if (scrollTop + 50 >= categoryTops[i]) {
        activeIndex = i;
        break;
      }
    }
    
    const activeCategory = foods[activeIndex].categoryId;
    
    if (activeCategory !== this.data.activeCategory) {
      this.setData({ 
        activeCategory,
        scrollTop
      });
    }
  },

  switchCategory: function(e) {
    const categoryId = e.currentTarget.dataset.id;
    this.setData({
      activeCategory: categoryId,
      scrollToId: categoryId,
      scrollTop: 0
    });
    
    setTimeout(() => {
      this.setData({
        scrollToId: categoryId
      });
    }, 50);
  },

  addToCart: function(e) {
    const foodId = e.currentTarget.dataset.id;
    const item = this.findFoodById(foodId);
    if (item) {
      const cartItems = { ...this.data.cartItems };
      if (cartItems[foodId]) {
        cartItems[foodId].quantity += 1;
      } else {
        cartItems[foodId] = { ...item, quantity: 1 };
      }
      this.updateCart(cartItems);
    }
  },

  removeFromCart: function(e) {
    const foodId = e.currentTarget.dataset.id;
    const cartItems = { ...this.data.cartItems };
    if (cartItems[foodId]) {
      cartItems[foodId].quantity -= 1;
      if (cartItems[foodId].quantity <= 0) {
        delete cartItems[foodId];
      }
      this.updateCart(cartItems);
    }
  },

  updateCart: function(cartItems) {
    let totalCount = 0;
    let totalPrice = 0;
    const cartItemsList = [];
    const formattedCartItems = {};
    
    Object.values(cartItems).forEach(item => {
      totalCount += item.quantity;
      totalPrice += item.price * item.quantity;
      formattedCartItems[item.id] = {
        ...item,
        formattedPrice: (item.price * item.quantity).toFixed(2),
        formattedSinglePrice: item.price.toFixed(2)
      };
      cartItemsList.push({
        ...item,
        formattedPrice: (item.price * item.quantity).toFixed(2),
        formattedSinglePrice: item.price.toFixed(2)
      });
    });
    
    this.setData({
      cartItems: formattedCartItems,
      cartItemsList: cartItemsList.sort((a, b) => a.id - b.id),
      totalCount,
      totalPrice: totalPrice.toFixed(2),
      isCartEmpty: totalCount === 0
    });
    
    // 自动关闭空购物车弹窗
    if (totalCount === 0 && this.data.showCartPopup) {
      this.setData({ showCartPopup: false });
    }
  },

  findFoodById: function(id) {
    for (const category of this.data.foods) {
      for (const item of category.items) {
        if (item.id === parseInt(id)) {
          // 添加分类ID便于跳转
          return { ...item, categoryId: category.categoryId };
        }
      }
    }
    return null;
  },

  toggleCartPopup: function() {
    if (this.data.isCartEmpty) {
      wx.showToast({
        title: '购物车是空的',
        icon: 'none'
      });
      return;
    }
    this.setData({
      showCartPopup: !this.data.showCartPopup
    });
  },

  clearCart: function() {
    wx.showModal({
      title: '提示',
      content: '确定要清空购物车吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            cartItems: {},
            cartItemsList: [],
            totalCount: 0,
            totalPrice: '0.00',
            isCartEmpty: true,
            showCartPopup: false
          });
        }
      }
    });
  },

  scrollToFood: function(e) {
    const categoryId = e.currentTarget.dataset.category;
    const foodId = e.currentTarget.dataset.id;
    
    this.setData({
      showCartPopup: false,
      activeCategory: categoryId,
      scrollToId: categoryId
    });
    
    setTimeout(() => {
      this.setData({
        scrollToId: `food-${foodId}`
      });
      
      // 高亮目标菜品
      const highlightId = `food-item-${foodId}`;
      this.setData({ [highlightId]: true });
      setTimeout(() => {
        this.setData({ [highlightId]: false });
      }, 1000);
    }, 300);
  },

  // 其他辅助函数
  onHide: function() {
    // 页面隐藏时关闭弹窗
    if (this.data.showCartPopup) {
      this.setData({ showCartPopup: false });
    }
  },
 // 在menu.js的handleCheckout方法中修改如下：
 handleCheckout: function() {
  if (this.data.isCartEmpty) {
    wx.showToast({ title: '请先添加商品', icon: 'none' });
    return;
  }
  
  // 获取当前时间
  const now = new Date();
  const orderTime = `${now.getFullYear()}-${(now.getMonth()+1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  // 生成订单ID
  const orderId = 'O' + now.getTime();
  
  // 准备订单数据
  const order = {
    id: orderId,
    time: orderTime,
    items: this.data.cartItemsList,
    totalCount: this.data.totalCount,
    totalPrice: this.data.totalPrice,
    status: '待支付',
    restaurant: '香喷喷私厨（零号大坝店）'
  };
  
  // 获取现有订单或初始化空数组
  let orders = wx.getStorageSync('orders') || [];
  
  // 添加新订单
  orders.unshift(order);
  
  // 保存到本地存储
  wx.setStorageSync('orders', orders);
  
  // 清空购物车
  this.setData({
    cartItems: {},
    cartItemsList: [],
    totalCount: 0,
    totalPrice: '0.00',
    isCartEmpty: true,
    showCartPopup: false
  });
  
  // 跳转到订单详情页
  wx.navigateTo({
    url: `/pages/order/order?id=${orderId}`
  });
}
});