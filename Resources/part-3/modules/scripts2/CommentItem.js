CommentItem: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a9027SzA7hFwoexII5zWiT9", "CommentItem");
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
o.CommentItem = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/SchoolModel"), c = t("../../../scripts/models/UserModel"), l = t("../../../scripts/gui/uicomponents/Alert"), p = t("../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../scripts/models/RoleOtherInfo"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.nameTxt = null;
e.dateAndTime = null;
e.comment = null;
e.likes = null;
e.likeToggle = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameTxt = this.getPathByNode("label2");
this.comment = this.getPathByNode("label6");
this.likes = this.getPathByNode("label5");
this.dateAndTime = this.getPathByNode("label3");
this.likeToggle = this.getPathByNode("Toggle");
this.addButtonListen(this.likeToggle, this, this.onLikeBtn);
};
e.prototype.start = function() {
var t = new Date(this.data.writeTime), e = t.getHours(), o = e < 10 ? "0" + e : e, i = t.getMinutes(), s = i < 10 ? "0" + i : i;
this.dateAndTime.getComponent(cc.Label).string = t.getMonth() + 1 + "/" + t.getDate() + "   " + o + ":" + s;
this.comment.getComponent(cc.Label).string = this.data.userContent;
this.nameTxt.getComponent(cc.Label).string = h.RoleOtherInfo.changeInputWordStr(this.data.userName);
this.likes.getComponent(cc.Label).string = this.data.goodCount;
if (1 == this.data.flag) {
this.likeToggle.getComponent(cc.Button).interactable = !1;
this.setSpriteFrame(this.likeToggle, "ui/menpai/praise_1");
}
this.comment.getComponent(cc.Label)._forceUpdateRenderData();
var n = this.node, r = this.comment;
n.height = r.height + 45 + 18 + 10;
};
e.prototype.onLikeBtn = function() {
if (this.data.school == c.UserModel.entity.school) {
this.data.goodCount++;
this.data.flag = 1;
this.likes.getComponent(cc.Label).string = this.data.goodCount;
this.likeToggle.getComponent(cc.Button).interactable = !1;
this.setSpriteFrame(this.likeToggle, "ui/menpai/praise_1");
a.SchoolModel.reqLike(this.data.id);
} else l.default.show(r.getText(859));
};
return n([ d ], e);
}(p.UIComponent);
o.CommentItem = u;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/UserModel": void 0
} ],