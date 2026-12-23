DayActiveCell: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8bce5a+iHZO2YYRSZowKTlI", "DayActiveCell");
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
o.DayActiveCell = void 0;
var r = t("../../../scripts/core/resmgr/ResMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/gameconfigs/LangMgr"), l = t("../../../scripts/models/HomeActiveModel"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = cc._decorator, u = d.ccclass, g = d.property, f = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.titleLabel = null;
e.btnLabel = null;
e.desLabel = null;
e.btnBg = null;
e.loadingBar = null;
e.itemBg = null;
e.data = null;
return e;
}
e.prototype.setData = function(t) {
this.data = t;
var e = a.getItem(t.id, "target");
this.titleLabel.string = c.getText(e.name);
if (1 == e.minute) {
var o = Math.floor(parseInt(t.state[1]) / 60), i = Math.floor(parseInt(e.condition[2]) / 60);
this.desLabel.string = c.getText("1026") + ":" + o + "/" + i;
} else this.desLabel.string = c.getText("1026") + ":" + t.state[1] + "/" + e.condition[2];
this.loadingBar.progress = parseInt(t.state[1]) / parseInt(e.condition[2]);
var s = t.state[0];
this.btnLabel.string = c.getText([ 1019, 1020, 1021 ][s]);
this.btnLabel.node.color = cc.color(0, 0, 0, 255);
0 == s ? this.btnBg.spriteFrame = r.ResMgr.commonAtlas.getSpriteFrame("button_c_1") : 1 == s ? this.btnBg.spriteFrame = r.ResMgr.commonAtlas.getSpriteFrame("button_c_2") : 2 == s && this.updateBtnEvent();
};
e.prototype.onCheckOrReward = function() {
var t = a.getItem(this.data.id, "target");
0 == this.data.state[0] ? p.default.show(c.getText(t.prompt)) : 1 == this.data.state[0] && l.HomeActiveModel.reqSevenDayReward(this.data.id, this);
};
e.prototype.updateBtnEvent = function() {
this.btnLabel.string = c.getText(1021);
this.btnBg.spriteFrame = r.ResMgr.commonAtlas.getSpriteFrame("button_c_4");
this.itemBg.node.color = cc.color(124, 124, 124, 255);
this.btnLabel.node.color = cc.color(150, 150, 150, 255);
};
n([ g(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ g(cc.Label) ], e.prototype, "btnLabel", void 0);
n([ g(cc.Label) ], e.prototype, "desLabel", void 0);
n([ g(cc.Sprite) ], e.prototype, "btnBg", void 0);
n([ g(cc.ProgressBar) ], e.prototype, "loadingBar", void 0);
n([ g(cc.Sprite) ], e.prototype, "itemBg", void 0);
return n([ u ], e);
}(h.UIComponent);
o.DayActiveCell = f;
cc._RF.pop();
}, {
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomeActiveModel": void 0
} ],