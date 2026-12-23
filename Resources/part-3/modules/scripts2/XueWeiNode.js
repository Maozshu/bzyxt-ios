XueWeiNode: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4c5fcy8dNNGwb7n6889OyzR", "XueWeiNode");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.XueWeiNode = void 0;
var n = function(t) {
s(e, t);
function e() {
var e = t.call(this) || this;
e.root = null;
e.childs = [];
e.toggle = null;
e.blackLines = [];
e.actlines = [];
e.isBlack = !1;
e.label = null;
e.ps = null;
e.sp = null;
e.sp1 = null;
e.nameId = "";
e.tag = 0;
e.flag = 0;
e.path1 = "";
e.path2 = "";
e.lv = 0;
e.root = null;
e.childs = [];
e.toggle = null;
e.blackLines = [];
e.actlines = [];
e.isBlack = !1;
e.label = null;
e.ps = null;
e.sp = null;
e.sp1 = null;
e.nameId = "";
e.tag = 0;
e.flag = 0;
e.lv = 0;
return e;
}
e.prototype.setTag = function(t) {
this.tag = t;
};
e.prototype.getTag = function() {
return this.tag;
};
e.prototype.setFlag = function(t) {
this.flag = t;
};
e.prototype.getFlag = function() {
return this.flag;
};
e.prototype.setRoot = function(t) {
this.root = t;
};
e.prototype.getRoot = function() {
return this.root;
};
e.prototype.setToggle = function(t) {
t.getComponent(cc.Toggle).isChecked = !1;
this.toggle = t;
};
e.prototype.getToggle = function() {
return this.toggle;
};
e.prototype.setChilds = function(t) {
this.childs.push(t);
};
e.prototype.getChild = function(t) {
return this.childs.length > 0 ? this.childs[t] : null;
};
e.prototype.getChilds = function() {
return this.childs;
};
e.prototype.setBlackLines = function(t) {
this.blackLines.push(t);
};
e.prototype.getBlackLine = function(t, e, o) {
var i = null;
if (this.blackLines.length) {
(i = this.blackLines[t]).active = e;
this.setSpriteFrame(i, "ui/zhenyuan/" + o, e);
return i;
}
return i;
};
e.prototype.getBlackLines = function() {
return this.blackLines;
};
e.prototype.setIsBlack = function(t) {
this.isBlack = t;
};
e.prototype.getIsBlack = function() {
return this.isBlack;
};
e.prototype.setLabel = function(t) {
this.label = t;
this.label.getComponent(cc.Label).string = "";
};
e.prototype.setLabelString = function(t, e) {
this.label.active = e;
this.label.getComponent(cc.Label).string = t;
};
e.prototype.setLv = function(t) {
this.lv = t;
};
e.prototype.getLv = function() {
return this.lv;
};
e.prototype.setPs = function(t) {
this.ps = t;
this.ps.active = !1;
};
e.prototype.getPs = function(t) {
this.ps.active = t;
return this.ps;
};
e.prototype.setBackground = function(t) {
this.sp = t;
};
e.prototype.getBackground = function(t) {
var e = "ui/zhenyuan/" + t;
this.setSpriteFrame(this.sp, e);
return this.sp;
};
e.prototype.setCheckmark = function(t) {
this.sp1 = t;
};
e.prototype.getCheckmark = function(t) {
var e = "ui/zhenyuan/" + t;
this.setSpriteFrame(this.sp1, e);
return this.sp1;
};
e.prototype.setNameId = function(t) {
this.nameId = t;
};
e.prototype.getNameId = function() {
return this.nameId;
};
return e;
}(t("../../../scripts/gui/uicomponents/UIComponent").UIComponent);
o.XueWeiNode = n;
cc._RF.pop();
}, {
"../../../scripts/gui/uicomponents/UIComponent": void 0
} ],