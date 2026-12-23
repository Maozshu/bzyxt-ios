GoodEvilForum: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4bc6boVhAhBjrsQptLeq5Mg", "GoodEvilForum");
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
o.GoodEvilForum = void 0;
var r = t("../../../../scripts/models/vos/RoleBaseInfo"), a = t("../../../../scripts2/ui/school/Forum"), c = t("../../../../scripts/models/SchoolModel"), p = t("../../../../scripts/mgrs/BundleMgr"), l = t("../../../../scripts/mgrs/LayerMgr"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = cc._decorator.ccclass, d = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.start = function() {
t.prototype.start.call(this);
this.cmtBtn.active = r.RoleBaseInfo.goodEvilCamp == this._school;
};
e.prototype.pushItemToList = function(t) {
for (var e = this.content.children.length - 1, o = 0; o < t.length; o++) {
var i = t[o], s = cc.instantiate(this.itemTemplate);
s.active = !0;
this.content.addChild(s);
s.addComponent("GoodEvilCommentItem").setData(i);
e++;
}
if (this.flag > 0 && this.tempBtn && e == this.listData.length) {
this.tempBtn.active = !0;
this.tempBtn.setSiblingIndex(this.listData.length);
this.tempBtn.getComponent(cc.Button).interactable = c.SchoolModel.theresmore;
this.tempBtn.color = c.SchoolModel.theresmore ? cc.color(255, 255, 255, 255) : cc.color(150, 150, 150, 255);
}
};
e.prototype.onCreatePostSucceed = function(t, e) {
var o = {
school: r.RoleBaseInfo.goodEvilCamp,
userName: r.RoleBaseInfo.userName,
userContent: c.SchoolModel.lastContent,
writeTime: Date.now(),
goodCount: 0,
flag: 0,
id: e,
roleID: r.RoleBaseInfo.roleID
};
this.listData.unshift(o);
this.content.removeAllChildren();
this.pushItemToList(this.listData);
};
e.prototype.onCommentBtn = function() {
p.default.prefabs.load("goodEvil/goodEvilBoard/GoodEvilPostEditor", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
h.PopUpMgr.addPopUp(o, l.LayerMgr.popUpLayer);
});
if (!this.btns[1].getComponent(cc.Toggle).isChecked) {
this.onGetLatestBtn();
this.btns[1].getComponent(cc.Toggle).isChecked = !0;
}
};
return n([ u ], e);
}(a.Forum);
o.GoodEvilForum = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/models/SchoolModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts2/ui/school/Forum": void 0
} ],