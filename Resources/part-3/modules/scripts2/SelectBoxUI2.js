SelectBoxUI2: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7b33eGl4IhGzpBgUpQJeZIY", "SelectBoxUI2");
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
o.SelectBoxUI2 = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/gameconfigs/AppData"), l = t("../../../scripts/models/PackageModel"), p = t("../../../scripts/models/RecastModel"), h = t("../../../scripts/models/RumorModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/gui/uicomponents/Alert"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = cc._decorator.ccclass, m = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "home/selectBox/SelectBoxUI2";
e.btns = [];
e.startBtn = null;
e.numLabel = null;
e.conRichText = null;
e.timeLabel = null;
e.selectNum = 1;
e.currentIndex = 0;
e.formulaId = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e < 5; e++) {
var o = this.getPathByNode("Bg/Button" + e);
this.addButtonListen(o, this, this.onClickSelectNum, e);
this.btns.push(o);
}
this.startBtn = this.getPathByNode("Bg/StartButton");
this.addButtonListen(this.startBtn, this, this.onClickStartEvent);
this.numLabel = this.getPathByNode("Bg/NumLabel");
this.conRichText = this.getPathByNode("Bg/ConRichText");
this.timeLabel = this.getPathByNode("Bg/TimeLabel");
};
e.prototype.start = function() {
this.conRichText.getComponent(cc.Label).string = "";
this.timeLabel.getComponent(cc.Label).string = a.getText(3396) + "00:00:00";
this.numLabel.getComponent(cc.Label).string = this.selectNum.toString();
1 == this.currentIndex ? this.startBtn.getComponentInChildren(cc.Label).string = a.getText(1291) : this.startBtn.getComponentInChildren(cc.Label).string = a.getText(1278);
this.data && this.needFormulaData();
};
e.prototype.resetUI = function() {
this.conRichText.getComponent(cc.Label).string = "";
this.timeLabel.getComponent(cc.Label).string = a.getText(3396) + "00:00:00";
};
e.prototype.setData = function(t, e) {
if (t) {
this.data = t;
this.formulaId = t.itemId;
}
this.currentIndex = e;
this.selectNum = 1;
};
e.prototype.needFormulaData = function() {
if (null != this.data) {
for (var t = this.getNeedItem(), e = a.getText(3406) + ": ", o = "", i = 0; i < t.length; i++) {
var s = r.getItem(t[i].itemId, "item");
e = (e = e + a.getText(s.Name) + "  ") + t[i].num + "/" + d.RoleBaseInfo.getItemNum(t[i].itemId);
c.lang == c.L_EN ? e += "   " : e += (i + 1) % 2 == 0 ? "\n" : "   ";
}
this.numLabel.getComponent(cc.Label).string = this.selectNum.toString();
this.conRichText.getComponent(cc.Label).string = e;
var n = r.getItem(this.formulaId, "formula");
n.hasOwnProperty("time") && (o += h.RumorModel.showSecondTime(this.selectNum * parseInt(n.time)));
this.timeLabel.getComponent(cc.Label).string = a.getText(3396) + o;
}
};
e.prototype.getNeedItem = function() {
for (var t = r.getItem(this.formulaId, "formula"), e = [], o = 1; o < 7; o++) {
var i = parseInt(t["material" + o]);
if (i > 0) {
var s = {
itemId: 0,
num: 0
};
s.itemId = i;
s.num = this.selectNum * parseInt(t["num" + o]);
e.push(s);
}
}
return e;
};
e.prototype.judgeNeedItemState = function() {
for (var t = !0, e = this.getNeedItem(), o = 0; o < e.length; o++) if (parseInt(e[o].num) > d.RoleBaseInfo.getItemNum(e[o].itemId)) {
t = !1;
break;
}
return t;
};
e.prototype.onClickSelectNum = function(t) {
var e = t.node.tag1, o = r.getItem(this.formulaId, "formula");
if (null != o) {
if (1 == e) {
this.selectNum--;
this.selectNum < 1 && (this.selectNum = 1);
} else if (2 == e) {
this.selectNum++;
this.selectNum > 10 && (1 != o.type && 2 != o.type && 3 != o.type || (this.selectNum = 10));
} else if (3 == e) {
this.selectNum -= 10;
this.selectNum < 1 && (this.selectNum = 1);
} else if (4 == e) {
this.selectNum += 10;
this.selectNum > 10 && (1 != o.type && 2 != o.type && 3 != o.type || (this.selectNum = 10));
}
if ((1 == o.type || 2 == o.type || 3 == o.type) && (3 == e || 4 == e) && this.selectNum >= 10) {
this.selectNum = 10;
u.default.show(a.getText(1308));
}
this.needFormulaData();
}
};
e.prototype.onClickStartEvent = function() {
this.data && (1 == this.currentIndex ? this.onStartBuildEquip() : this.onMakeBuildEquip());
};
e.prototype.onStartBuildEquip = function() {
var t = this, e = r.getItem(this.data.itemId, "formula");
if (1 != e.type && 2 != e.type && 3 != e.type || !l.PackageModel.judgePackageLimit()) if (this.judgeNeedItemState()) {
var o = a.getText("1304").replace(/\[1\]/, a.getText(e.name));
u.default.show(o, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && p.RecastModel.reqBuildEquip(t.data.itemId, t.selectNum);
});
} else u.default.show(a.getText(1307));
};
e.prototype.onMakeBuildEquip = function() {
var t = this, e = r.getItem(this.data.itemId, "formula");
if (this.judgeNeedItemState()) {
var o = a.getText("1443").replace(/\[1\]/, a.getText(e.name));
u.default.show(o, [ {
flag: 0,
name: a.getText("332")
}, {
flag: 1,
name: a.getText("333")
} ], function(e) {
0 == e && p.RecastModel.reqBeginMakeMedicine(t.data.itemId, t.selectNum);
});
} else u.default.show(a.getText(1307));
};
return n([ f ], e);
}(g.UIComponent);
o.SelectBoxUI2 = m;
cc._RF.pop();
}, {
"../../../scripts/gameconfigs/AppData": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/RecastModel": void 0,
"../../../scripts/models/RumorModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0
} ],