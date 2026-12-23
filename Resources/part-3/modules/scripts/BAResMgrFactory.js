BAResMgrFactory: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "efb4eVjr1VFU5Xzs+Rc0wuw", "BAResMgrFactory");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.baResMgrFactory = void 0;
var i = t("./NpcResMgr"), n = t("./PlayerResMgr"), r = function() {
function t() {}
t.prototype.createResMgr = function(t) {
switch (t) {
case 1:
return new n.PlayerResMgr();

default:
return new i.NpcResMgr();
}
};
return t;
}();
o.baResMgrFactory = new r();
cc._RF.pop();
}, {
"./NpcResMgr": "NpcResMgr",
"./PlayerResMgr": "PlayerResMgr"
} ],