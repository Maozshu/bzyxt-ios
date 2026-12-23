SpecialAgreementUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "14f64vwfHtL3L2SG2MOjNwf", "SpecialAgreementUI");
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
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
var r = t("../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../scripts/gui/uicomponents/UIComponent"), c = cc._decorator, p = c.ccclass, l = (c.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.UINode = null;
e.titleLabel = null;
e.textLabel = null;
e.content = null;
e.title = "";
e.text = "";
e.sizeDatas = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.UINode = this.getPathByNode("UINode");
this.titleLabel = this.getPathByNode("UINode/TopNode/title");
this.textLabel = this.getPathByNode("UINode/Bg/scrollView/view/content/item");
this.content = this.getPathByNode("UINode/Bg/scrollView/view/content");
this.addButtonListen(this.getPathByNode("UINode/TopNode/button"), this, this.onBackBtn);
var e = this.UINode.getComponent(cc.Widget);
e.updateAlignment();
var o, i = cc.winSize.width, s = cc.winSize.height;
o = cc.sys.os !== cc.sys.OS_ANDROID || jsb.reflection.callStaticMethod("org/cocos2dx/lib/Cocos2dxHelper", "getSDKVersion", "()I") >= 28 ? cc.sys.getSafeAreaRect() : this.getSafeAreaRect();
e.top = s - o.y - o.height;
e.bottom = o.y;
e.left = o.x;
e.right = i - o.x - o.width;
e.updateAlignment();
};
e.prototype.start = function() {
this.titleLabel.getComponent(cc.Label).string = this.title;
this.textLabel.parent.getComponent(cc.Widget).updateAlignment();
this.textLabel.width = this.textLabel.parent.width;
this.content.getComponent(cc.Widget).updateAlignment();
var t = this.textLabel.getComponent(cc.RichText);
t.maxWidth = this.textLabel.parent.width;
t.string = this.text;
t.maxWidth = this.content.width - 10;
t._activeInHierarchy = !0;
t._updateRichText();
};
e.prototype.getSafeAreaRect = function() {
var t = jsb.Device.getSafeAreaEdge(), e = cc.view.getFrameSize(), o = cc.view.getVisibleSizeInPixel(), i = .5 * (e.height - o.height);
t.z = t.x = i;
t.y = t.w = .5 * (e.width - o.width);
var s = new cc.Vec2(t.y, e.height - t.z), n = new cc.Vec2(e.width - t.w, t.x), r = {
left: 0,
top: 0,
width: e.width,
height: e.height
};
cc.view.convertToLocationInView(s.x, s.y, r, s);
cc.view.convertToLocationInView(n.x, n.y, r, n);
cc.view._convertPointWithScale(s);
cc.view._convertPointWithScale(n);
return cc.rect(s.x, s.y, n.x - s.x, n.y - s.y);
};
e.prototype.setShowData = function(t, e) {
this.title = t;
this.text = e;
};
e.prototype.onBackBtn = function() {
r.PopUpMgr.removePopUp(this.node);
};
return n([ p ], e);
}(a.UIComponent));
o.default = l;
cc._RF.pop();
}, {
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gui/uicomponents/UIComponent": void 0
} ],