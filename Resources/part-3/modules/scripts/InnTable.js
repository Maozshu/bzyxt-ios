InnTable: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7aaa80RYRRJNrjMpF0UaZqC", "InnTable");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.InnTable = void 0;
var a = t("../../utils/MadConst"), s = t("./TouchableObj"), l = t("../../gameconfigs/LangMgr"), c = t("../../gameconfigs/CFMgr"), p = t("../../models/InnManageModel"), h = t("../../mgrs/TimeMgr"), u = t("../../models/vos/RoleBaseInfo"), f = t("../../gui/uicomponents/Alert"), d = cc._decorator, g = d.ccclass, m = (d.property, 
function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.data = null;
e.spriteNode = null;
e.lockIcon = null;
e.unlockIcon = null;
e.hotStr = null;
e.coinStr = null;
e.coinSpr = null;
e.progress = null;
e.index = -1;
e.tableConfig = null;
e.ordered = !1;
e.costTime = 0;
e.guestId = -1;
e.unlockAnim = null;
e.eatAnim = null;
e.npcScale = a.madConst.NPC_SCALE;
e._mealResolve = null;
e.state = -1;
e.leaving = !1;
return e;
}
e.prototype.testMethod = function(t) {
var e = this, o = this.spriteNode.parent.convertToNodeSpaceAR(t, this.out), i = this.spriteNode.getBoundingBox();
this.outV2.x = o.x;
this.outV2.y = o.y;
var n = this.spriteNode.getComponent(cc.Sprite).spriteFrame;
if (n && n.getRect().width > 10 && n.getRect().height > 10) {
var r = n.getOffset(), a = n.getRect(), s = n.getOriginalSize(), c = .5 * (s.width - a.width) + r.x, h = .5 * (s.height - a.height) + r.y;
i.x += c;
i.y += h;
i.width = a.width;
i.height = a.height;
}
if (i.contains(this.outV2)) if (this.data.state >= 0 && this.data.reward[8114] > 0) {
cc.log(this.tableConfig.cost);
p.InnManageModel.reqReceiveTable(this.index);
} else if (this.data.state < 0 && p.InnManageModel.hotVal >= this.tableConfig.unlock_pop) {
var d = u.RoleBaseInfo.getItemNum(8114), g = l.getText(202201236).replace(/\[1\]/, this.tableConfig.cost);
f.default.show(g, [ {
name: l.getText(332),
flag: 0
}, {
name: l.getText(333),
flag: 1
} ], function(t) {
0 == t && (d > e.tableConfig.cost ? p.InnManageModel.reqTableUnlock(e.index) : f.default.show(l.getText(202201181)));
});
}
return !1;
};
e.prototype.onLoad = function() {
this.spriteNode = this.node;
this.lockIcon = this.node.getChildByName("lock");
this.unlockIcon = this.node.getChildByName("unlock");
this.unlockAnim = this.node.getChildByName("unlockAnim");
this.hotStr = this.node.getChildByName("hotFactor");
this.coinStr = this.node.getChildByName("cost");
this.progress = this.node.getChildByName("progress").getComponent(cc.ProgressBar);
this.tableConfig = c.getItem(this.index, "tableconfig");
this.eatAnim = this.node.getChildByName("anibg");
this.coinSpr = this.node.getChildByName("coin");
cc.tween(this.coinSpr).by(.5, {
position: cc.v3(0, 10)
}).by(.5, {
position: cc.v3(0, -10)
}).union().repeatForever().start();
this.checkData(!1);
};
e.prototype.onClickCoin = function() {
cc.log("touched");
};
e.prototype.onClickUnlock = function() {
cc.log("Unlock");
};
e.prototype.setData = function(t, e, o) {
void 0 === o && (o = 0);
this.data = t;
this.index = Number(e);
this.guestId = o;
};
e.prototype.updateTable = function(t) {
if (this.data.state != t.state || this.data.reward != t.reward) {
this.data = t;
this.checkData(!0);
}
};
e.prototype.checkData = function(t) {
var e = this, o = parseInt(this.data.state), i = "ui/sim/sim_table_" + [ "lock", "idle", "busy" ][o + 1];
1 == o && (i += "_" + Math.floor(5 * Math.random() + 1));
if (o < 0) this.checkLockState(); else {
if (1 == o) {
this.progress.node.active = !0;
this.eatAnim.active = !0;
} else {
this.progress.node.active = !1;
this.eatAnim.active = !1;
}
this.lockIcon.active = !1;
this.unlockIcon.active = !1;
this.hotStr.active = !1;
this.coinStr.active = !1;
}
if (this.state != o) if (t && -1 == this.state) {
this.state = o;
1 == this.state ? this.playEatAnim() : this.playUnlockAnim().then(function() {
e.setSpriteFrame(e.spriteNode, i);
});
} else {
this.state = o;
this.setSpriteFrame(this.spriteNode, i);
} else if (!t) {
this.state = o;
this.setSpriteFrame(this.spriteNode, i);
}
var n = !1;
1 == o && this.startMeal();
for (var r in this.data.reward) this.data.reward[r] > 0 && (n = !0);
this.coinSpr.active = n;
};
e.prototype.playUnlockAnim = function() {
var t = this;
return new Promise(function(e) {
t.unlockAnim.active = !0;
var o = t, i = t.unlockAnim.getComponent(sp.Skeleton);
i.setEventListener(function(t, o) {
"change" == o.data.name && e();
});
i.setCompleteListener(function() {
o.unlockAnim.active = !1;
});
});
};
e.prototype.playEatAnim = function() {
this.eatAnim.active = !0;
};
e.prototype.setOrdered = function(t) {
this.ordered = !0;
this.guestId = t;
};
e.prototype.getOrdered = function() {
return this.ordered;
};
e.prototype.setFree = function() {
this.leaving = !1;
this.ordered = !1;
this.eatAnim.active = !1;
this.progress.node.active = !1;
};
e.prototype.checkFree = function() {
return 0 == this.data.state && !this.ordered;
};
e.prototype.checkFinished = function() {
return !(this.ordered || this.costTime > 0);
};
e.prototype.checkLockState = function() {
if (this.data.state < 0) {
var t = p.InnManageModel.hotVal >= this.tableConfig.unlock_pop;
this.hotStr.active = !t;
this.coinStr.active = t;
this.lockIcon.active = !t;
this.unlockIcon.active = t;
t ? this.coinStr.getComponent(cc.Label).string = this.tableConfig.cost : this.hotStr.getComponent(cc.Label).string = l.getText(202201012).replace(/\[1\]/, this.tableConfig.unlock_pop);
}
};
e.prototype.startMeal = function() {
this.ordered = !1;
this.data.state = 1;
this.costTime = this.calculateEndTime(this.data.tableTaskInfo.dishList);
};
e.prototype.calculateEndTime = function(t) {
for (var e = 0, o = 0; o < t.length; o++) e += 1e3 * c.getItem(t[o], "dishconfig").eattime;
return e;
};
e.prototype.sceneCall = function() {
if (1 == this.data.state) {
var t = h.TimeMgr.getSTimestamp(), e = 1e3 * this.data.tableTaskInfo.beginTime;
if (t - e < this.costTime) {
var o = (t - e) / this.costTime;
this.progress.progress = o;
} else if (this.costTime > 0) {
this.costTime = 0;
this.leaving = !0;
this.ordered = !1;
p.InnManageModel.recordFinishTables(this.index);
this.eatAnim.active = !1;
}
}
};
return r([ g ], e);
}(s.TouchableObj));
o.InnTable = m;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../gui/uicomponents/Alert": "Alert",
"../../mgrs/TimeMgr": "TimeMgr",
"../../models/InnManageModel": "InnManageModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/MadConst": "MadConst",
"./TouchableObj": "TouchableObj"
} ],