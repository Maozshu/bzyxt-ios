ReturnTaskPage: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f215cHmXvZHw7Xp1MURDoow", "ReturnTaskPage");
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
o.ReturnTaskPage = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../model3/ReturnModel"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = cc._decorator, u = h.ccclass, d = h.property, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.taskItem = null;
e.progress = null;
e.giftBtns = Array();
e.layout = null;
return e;
}
e.prototype.onLoad = function() {
var e = this;
t.prototype.onLoad.call(this);
this.taskItem.removeFromParent(!1);
this.giftBtns.forEach(function(t, o) {
e.addButtonListen(t, e, e.onGiftClick, o + 1);
});
};
e.prototype.loadTasks = function() {
for (var t = c.ReturnModel.taskData.tasks, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.taskItem);
o.getComponent("ReturnTaskItem").id = t[e][0];
this.layout.addChild(o);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.taskItem.destroy();
};
e.prototype.showRewardPre = function(t) {
for (var e = t.split("|"), o = "", i = 0; i < e.length; i++) {
var s = e[i].split(","), n = a.getItem(s[0], "item");
o += l.getText(n.Name) + "   " + s[1] + " \n ";
}
p.default.show(o);
};
e.prototype.onGiftClick = function(t) {
var e = t.node.tag1;
if (c.ReturnModel.taskData.liveness < a.getItem(e, "Return_Award").liveness) {
var o = a.getItem(e, "Return_Award");
this.showRewardPre(o.award1);
} else this.isGiftReceived(e) || c.ReturnModel.reqReceiveLivenessAward(e);
};
e.prototype.refresh = function() {
this.refreshTasks();
this.refreshGifts();
};
e.prototype.refreshTasks = function() {
this.layout.children.forEach(function(t) {
t.getComponent("ReturnTaskItem").refresh();
});
};
e.prototype.refreshGifts = function() {
var t = c.ReturnModel.taskData.liveness;
this.node.getChildByName("liveness").getComponent(cc.Label).string = l.getText("6000321").replace(/\[1\]/, t.toString());
this.progress.progress = t / 100;
this.progress.getComponentInChildren(cc.Widget).updateAlignment();
for (var e = 0; e < this.giftBtns.length; e++) {
var o = this.giftBtns[e];
o.getChildByName("Background").active = !1;
o.getChildByName("checkmark").active = !1;
o.getChildByName("checked").active = !1;
var i = this.node.getChildByName("Prograss").getChildByName("label" + (e + 1)).getComponent(cc.Label);
if (t < a.getItem(e + 1, "Return_Award").liveness) {
o.getComponent(cc.Button).interactable = !0;
o.getChildByName("Background").active = !0;
i.string = (20 * (e + 1)).toString();
} else if (this.isGiftReceived(e + 1)) {
o.getComponent(cc.Button).interactable = !1;
o.getChildByName("checked").active = !0;
i.string = (20 * (e + 1)).toString();
} else {
o.getComponent(cc.Button).interactable = !0;
o.getChildByName("checkmark").active = !0;
i.string = l.getText("1020");
}
}
};
e.prototype.isGiftReceived = function(t) {
for (var e = c.ReturnModel.taskData.livenessDatas, o = 0; o < e.length; o++) if (e[o] == t) return !0;
return !1;
};
n([ d(cc.Node) ], e.prototype, "taskItem", void 0);
n([ d(cc.ProgressBar) ], e.prototype, "progress", void 0);
n([ d([ cc.Node ]) ], e.prototype, "giftBtns", void 0);
n([ d(cc.Node) ], e.prototype, "layout", void 0);
return n([ u ], e);
}(r.UIComponent);
o.ReturnTaskPage = g;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../model3/ReturnModel": "ReturnModel"
} ],