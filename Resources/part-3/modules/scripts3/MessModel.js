MessModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a8bbc87mSxL5Z5OBrMjkhcm", "MessModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MessModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/net/HttpConst"), n = t("../../scripts/utils/EvName"), r = t("../net3/MessNet"), a = t("../../scripts/gameconfigs/LangMgr"), c = t("../../scripts/mgrs/BundleMgr"), p = t("../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../scripts/mgrs/LayerMgr"), h = function() {
function t() {
this.messageList = [];
this.showing = !1;
this.promptUI = null;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(s.HttpConst.STC_DEL_MESSAGE_RES, function(e, o) {
if (!o.hasOwnProperty("error")) {
t.messageList.splice(0, 1);
t.showMessage();
}
}, this);
i.MessageCenter.on(s.HttpConst.STC_MESSAGE_LIST_NOTIFY, function(e, o) {
if (!o.hasOwnProperty("error")) {
var i = o.HorseRaceLampWrapperList;
t.messageList = [];
if (i && i.length > 0) {
for (var s = 0; s < i.length; s++) t.messageList.push([ i[s].messageId, i[s].HorseRaceLamp ]);
t.showMessage();
}
}
}, this);
i.MessageCenter.on(s.HttpConst.STC_HORSE_RACE_LAMP, function(t, e) {
e.hasOwnProperty("error") || i.MessageCenter.dispatch(n.EvName.BULLET_CURTANIN, e);
}, this);
i.MessageCenter.on(s.HttpConst.STC_HORSE_RACE_LAMP_WRAPPER, function(e, o) {
if (!o.hasOwnProperty("error") && o.messageId) {
t.messageList.push([ o.messageId, o.HorseRaceLamp ]);
var i = p.PopUpMgr.getPopUps();
t.showing || 0 != i.length || t.showMessage();
}
});
};
t.prototype.callShowMessage = function() {
(!this.showing || this.promptUI && !cc.isValid(this.promptUI)) && this.showMessage();
};
t.prototype.showMessage = function() {
var t = this;
if (this.messageList.length <= 0) this.showing = !1; else {
this.promptUI = null;
var e = this.messageList[0], o = e[1].Category, i = JSON.parse(e[1].Content), s = "";
if (2 == o) {
var n = {
0: 6000282,
1: 6000283
};
n[i.Reason] && (s = a.getText(n[i.Reason]).replace(/\[1\]/, i.Tips));
} else s = i;
this.showing = !0;
c.default.prefabs.load("comUI/PromptUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
p.PopUpMgr.addPopUp(n, l.LayerMgr.popUpLayer);
var r = n.addComponent("PromptUI");
r.setData(s, !0, null, function() {
t.reqDelMessage(e[0]);
});
r.setTimeCtrl(1);
r.setEnterBtn();
t.promptUI = n;
});
}
};
t.prototype.reqDelMessage = function(t) {
this.promptUI = null;
r.MessNet.sendMsg(s.HttpConst.CTS_DEL_MESSAGE_REQ, {
MessageId: t
});
};
return t;
}();
o.MessModel = new h();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/MessNet": "MessNet"
} ],