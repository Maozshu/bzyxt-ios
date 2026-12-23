BackMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70bbdeZkAlFLb65l3dMDi83", "BackMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.BackMgr = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/gui/uicomponents/Alert"), n = function() {
function t() {
this.test = {
MainMenuUI: [ 0, "ToggleGroup/Toggle5" ],
ComBgUI: [ 2, [ "Bg/downNode/", {
NetworkBtnList: "/ToggleGroup/Toggle4"
}, {
HomeActiveToggle: "UINode/CButton"
} ], [ "Bg/midleNode/", {
TaskChooseUI: "/button"
}, {
ChatSenderUI: "UINode/CButton"
} ] ],
ChargeShopUI: [ 1, "UINode1/BackButton", "UINode1Mini/BackButton" ],
NoticeUI: [ 0, "UINode/TopNode/button" ],
minimapUI: [ 0, "MapTable/MapCross" ]
};
}
t.prototype.goBack = function() {
for (var t = this.test, e = i.PopUpMgr.getPopUps(), o = e.length - 1; o >= 0; o--) {
var n = e[o][0];
if (n) {
var r = this.getPath(n, t[n.name]);
if (r) {
var a = this.getNodeByPath(n, r);
if (a) {
var c = a.getComponent(cc.Toggle) ? a.getComponent(cc.Toggle) : a.getComponent(cc.Button);
if (a.func && c.interactable) a.emit("click", c); else {
var p = c instanceof cc.Toggle ? c.checkEvents[0] : c.clickEvents[0];
p.emit([ p.target, p.customEventData ]);
}
return;
}
}
}
}
s.default.show("是否退出游戏");
};
t.prototype.isActive = function(t) {
return !!t.active && (!t.parent || this.isActive(t.parent));
};
t.prototype.getPath = function(t, e) {
if (null == e) return null;
if (0 == e[0]) {
if ("string" == typeof e[1]) return e[1];
} else if (1 == e[0]) for (var o = 1; o < e.length; o++) {
var i = this.getNodeByPath(t, e[o]);
if (i && this.isActive(i)) return e[o];
} else if (2 == e[0]) for (o = 1; o < e.length; o++) {
var s = e[o];
if ("string" == typeof s[0]) for (var n = s[0], r = 1; r < s.length; r++) {
var a = s[r];
for (var c in a) if (this.getNodeByPath(t, n + c) && "string" == typeof a[c]) return "/" == a[c][0] ? n + c + a[c] : a[c];
}
}
return null;
};
t.prototype.getNodeByPath = function(t, e) {
for (var o = e.split("/"), i = 0; i < o.length; i++) if (!(t = t.getChildByName(o[i])) || !cc.isValid(t)) {
cc.log("策划改下表，当前路径无效");
return null;
}
return t;
};
return t;
}();
o.BackMgr = new n();
cc._RF.pop();
}, {
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0
} ],