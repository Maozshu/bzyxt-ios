GoodEvilCommentItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "98b1d0/CbpJT51UJFFjRsfN", "GoodEvilCommentItem");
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
o.GoodEvilCommentItem = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/models/vos/RoleBaseInfo"), c = t("../../../../scripts2/ui/school/CommentItem"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/models/SchoolModel"), h = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.onLikeBtn = function() {
if (this.data.school == a.RoleBaseInfo.goodEvilCamp) {
this.data.goodCount++;
this.data.flag = 1;
this.likes.getComponent(cc.Label).string = this.data.goodCount;
this.likeToggle.getComponent(cc.Button).interactable = !1;
this.setSpriteFrame(this.likeToggle, "ui/menpai/praise_1");
l.SchoolModel.reqLike(this.data.id);
} else r.default.show(p.getText(859));
};
return n([ h ], e);
}(c.CommentItem);
o.GoodEvilCommentItem = u;
cc._RF.pop();
}, {
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/SchoolModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts2/ui/school/CommentItem": void 0
} ],