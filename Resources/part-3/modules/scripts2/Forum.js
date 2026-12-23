Forum: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "54ea7yWCD9GqKSVxUa3v1Td", "Forum");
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
o.Forum = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/models/SchoolModel"), c = t("../../../scripts/gui/uicomponents/UIComponent"), l = t("../../../scripts/core/events/MessageCenter"), p = t("../../../scripts/utils/EvName"), h = t("../../../scripts/mgrs/BundleMgr"), d = t("../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../scripts/mgrs/LayerMgr"), g = t("../../../scripts/models/UserModel"), f = t("../../../scripts/models/vos/RoleBaseInfo"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "menpai/Forum";
e.itemTemplate = null;
e.content = null;
e.titleLabel = null;
e.titleIcon = null;
e.moreBtn = null;
e.cmtBtn = null;
e.backBtn = null;
e.tempBtn = null;
e.btns = [];
e._school = 0;
e.listData = [];
e.flag = 0;
e.isFromSectIntroduction = !1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate = this.getPathByNode("Bg/frame1/scrollview/Item");
this.itemTemplate.removeFromParent(!1);
this.moreBtn = this.getPathByNode("button2");
this.moreBtn.removeFromParent(!1);
this.cmtBtn = this.getPathByNode("Bg/frame1/button1");
this.addButtonListen(this.cmtBtn, this, this.onCommentBtn);
this.titleIcon = this.getPathByNode("Bg/topBg/sprite");
this.titleLabel = this.getPathByNode("Bg/topBg/titleLabel");
this.content = this.getPathByNode("Bg/frame1/scrollview/view/content");
this.backBtn = this.getPathByNode("UINode/BackBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("Bg/frame1/ToggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onClick, e);
this.btns.push(o);
}
};
e.prototype.start = function() {
this.cmtBtn.active = g.UserModel.entity.school == this._school;
this.titleLabel.getComponent(cc.Label).string = r.getText(851).replace(/\[1\]/, r.getSchool(this._school));
this.setSpriteFrame(this.titleIcon, "ui/menpai/sect_" + this._school);
if (this.isFromSectIntroduction) {
this.onGetLatestBtn();
this.btns[1].getComponent(cc.Toggle).isChecked = !0;
} else this.onGetMostLikeBtn();
};
e.prototype.setSchool = function(t) {
this._school = t;
};
e.prototype.addEventListeners = function() {
l.MessageCenter.on(p.EvName.ON_GET_PAGE, this.onGetPage, this);
l.MessageCenter.on(p.EvName.ON_GET_MOSTLIKED, this.onGetMostLiked, this);
l.MessageCenter.on(p.EvName.CREATE_POST_SUCCEED, this.onCreatePostSucceed, this);
};
e.prototype.removeEventListeners = function() {
l.MessageCenter.off(p.EvName.ON_GET_PAGE, this.onGetPage, this);
l.MessageCenter.off(p.EvName.ON_GET_MOSTLIKED, this.onGetMostLiked, this);
l.MessageCenter.off(p.EvName.CREATE_POST_SUCCEED, this.onCreatePostSucceed, this);
};
e.prototype.onGetPage = function(t, e) {
this.flag = 1;
this.listData = this.listData.concat(e);
this.pushItemToList(e);
};
e.prototype.onGetMostLiked = function(t, e) {
this.flag = 0;
this.pushItemToList(e);
};
e.prototype.pushItemToList = function(t) {
for (var e = this.content.children.length - 1, o = 0; o < t.length; o++) {
var i = t[o], s = cc.instantiate(this.itemTemplate);
s.active = !0;
this.content.addChild(s);
s.addComponent("CommentItem").setData(i);
e++;
}
if (this.flag > 0 && this.tempBtn && e == this.listData.length) {
this.tempBtn.active = !0;
this.tempBtn.setSiblingIndex(this.listData.length);
this.tempBtn.getComponent(cc.Button).interactable = a.SchoolModel.theresmore;
this.tempBtn.color = a.SchoolModel.theresmore ? cc.color(255, 255, 255, 255) : cc.color(150, 150, 150, 255);
}
};
e.prototype.onCreatePostSucceed = function(t, e) {
var o = {
school: g.UserModel.entity.school,
userName: f.RoleBaseInfo.userName,
userContent: a.SchoolModel.lastContent,
writeTime: Date.now(),
goodCount: 0,
flag: 0,
id: e,
roleID: f.RoleBaseInfo.roleID
};
this.listData.unshift(o);
this.content.removeAllChildren();
this.pushItemToList(this.listData);
};
e.prototype.onClick = function(t) {
0 == t.node.tag1 ? this.onGetMostLikeBtn() : this.onGetLatestBtn();
};
e.prototype.onGetLatestBtn = function() {
this.content.removeAllChildren();
this.tempBtn = cc.instantiate(this.moreBtn);
this.addButtonListen(this.tempBtn, this, this.onGetMoreBtn);
this.content.addChild(this.tempBtn);
this.listData = [];
a.SchoolModel.reqPostPage(this._school, 2, 1);
};
e.prototype.onGetMostLikeBtn = function() {
a.SchoolModel.newPostPage = 0;
this.content.removeAllChildren();
this.tempBtn = null;
this.listData = [];
a.SchoolModel.reqPostPage(this._school, 1, 1);
};
e.prototype.onCommentBtn = function() {
h.default.prefabs.load("menpai/PostEditor", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
d.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer);
});
if (!this.btns[1].getComponent(cc.Toggle).isChecked) {
this.onGetLatestBtn();
this.btns[1].getComponent(cc.Toggle).isChecked = !0;
}
};
e.prototype.onGetMoreBtn = function() {
a.SchoolModel.reqPostPage(this._school, 2, a.SchoolModel.newPostPage + 1);
};
e.prototype.onBackBtn = function() {
d.PopUpMgr.removePopUp(this.node);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
this.moreBtn.destroy();
};
return n([ m ], e);
}(c.UIComponent);
o.Forum = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/SchoolModel": void 0,
"../../../scripts/models/UserModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],