ScrollViewNUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "68040ITEk9Ck4TSIprE9MZI", "ScrollViewNUI");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.ScrollViewNUI = void 0;
var i = function() {
function t(t) {
this.sv = null;
this.content = null;
this.view = null;
this.itemRender = null;
this.cachePool = [];
this.dataList = [];
this.maxNum = 3;
this.row = 1;
this.itemHeight = 225;
this.initY = 0;
this.needSize = 0;
this.visibleHeight = 0;
this.curOffset = 0;
this.miniIdx = 0;
this.showItemList = [];
this.showNodeList = [];
this.startPos = cc.v3(0, 0, 0);
this.callBack = null;
this.itemjsName = "";
this.showItemList = [];
this.showNodeList = [];
this.cachePool = [];
this.dataList = [];
this.sv = t.sv;
this.view = this.sv.getChildByName("view");
this.content = this.view.getChildByName("content");
this.sv.on("scrolling", this.onScrolling.bind(this), this);
this.itemRender = t.itemRender;
this.maxNum = t.maxNum;
var e = cc.view.getVisibleSize().width / 720;
e > 1 && (e = 1);
this.startPos = cc.v3(0, this.content.position.y);
this.itemHeight = this.itemRender.height * e + 5;
this.visibleHeight = this.sv.height;
this.initY = -this.itemHeight / 2;
this.row = t.row;
this.itemjsName = t.itemjsName;
}
t.prototype.initObjs = function() {
var t, e = 0, o = cc.view.getVisibleSize().width / 720;
o > 1 && (o = 1);
t = Math.ceil(this.dataList.length / this.row);
for (var i = 0; i < this.maxNum && !(i > t); i++) {
var n = cc.instantiate(this.itemRender);
n.active = !0;
n.scale = o;
e = this.initY - this.itemHeight * i;
n.position = cc.v3(0, e);
this.content.addChild(n);
this.showItemList.push(n);
this.onRefresh(n, i, i);
}
};
t.prototype.loadList = function(t) {
this.dataList = t;
this.content.removeAllChildren();
this.content.destroyAllChildren();
this.startPos && (this.content.position = this.startPos);
this.initObjs();
this.needSize = Math.ceil(this.dataList.length / this.row) * this.itemHeight;
this.content.setContentSize(new cc.Size(this.content.getContentSize().width, this.needSize));
};
t.prototype.refresh = function() {
var t = this.curOffset, e = this.needSize;
if (!(t < 0 || t + this.visibleHeight >= e)) {
var o = 0, i = this.miniIdx, n = Math.floor(t / this.itemHeight);
if (i != n) {
var r = this.initY - this.itemHeight * n, a = this.initY - this.itemHeight * (n + this.maxNum), s = [], l = [];
this.showItemList.forEach(function(t, e) {
t.y > r || t.y <= a ? s.push(t.uuid) : l.push(i + e);
});
for (var c = this.showItemList.length - 1; c >= 0; c--) {
var p = this.showItemList[c];
if (s.indexOf(p.uuid) >= 0) {
this.cachePool.push(p);
this.showItemList.splice(c, 1);
}
}
this.miniIdx = n;
for (var h = 0; h < this.maxNum; h++) {
o = n + h;
l.indexOf(o) < 0 && this.refreshItem(o, h);
}
}
}
};
t.prototype.refreshItem = function(t, e) {
if (!(t < 0 || t >= Math.ceil(this.dataList.length / this.row))) {
var o = this.cachePool.pop();
if (null != o) {
var i;
i = this.initY - this.itemHeight * t;
o.position = cc.v3(0, i);
o.active = !0;
this.onRefresh(o, e, t);
this.showItemList.push(o);
this.showItemList.sort(function(t, e) {
return -t.position.y + e.position.y;
});
} else console.error("obj is null！");
}
};
t.prototype.onRefresh = function(t, e, o) {
for (var i = 0; i < this.row; i++) {
var n = t.getChildByName("Item" + (i + 1)), r = n.getComponent(this.itemjsName);
null == r && (r = n.addComponent(this.itemjsName));
this.showNodeList.push(n);
if (this.dataList[o * this.row + i]) {
n.active = !0;
var a = this.dataList[o * this.row + i];
a.idx = o * this.row + i;
r.onRefresh(a);
} else n.active = !1;
}
};
t.prototype.getShowNodeList = function() {
return this.showNodeList;
};
t.prototype.onRefreshItem = function(t, e) {
this.showNodeList[t] && this.showNodeList[t].getComponent(this.itemjsName).onRefresh(e);
};
t.prototype.onScrolling = function() {
var t = this.sv.getComponent(cc.ScrollView).getScrollOffset();
this.curOffset = t.y;
this.refresh();
};
return t;
}();
o.ScrollViewNUI = i;
cc._RF.pop();
}, {} ],