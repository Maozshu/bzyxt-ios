SFightUtils: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "3b410aW5HZARZKE6b3cF3bV", "SFightUtils");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SFightUtils = void 0;
var i = t("../battlesystem/SkillTypes"), n = t("../gameconfigs/CFMgr"), r = t("../gui/battle/btcomps/ActorDir");
o.SFightUtils = {
getFolder: function(t) {
var e = n.getItem(t, "skill");
return this.getFolderBySkType(e.Type);
},
getFolderBySkType: function(t) {
switch (t) {
case i.SWORD:
return "jian/";

case i.BLADE:
return "dao/";

case i.STICK:
return "gun/";

case i.WHIP:
return "bian/";

case i.HIDDEN_WEAPON:
return "anqi/";

case i.QINGONG:
return "qinggong/";

case i.NEIGONG:
return "neigong/";

case i.FIST:
return "quan/";

default:
return "common/";
}
},
getNAttackFile: function(t) {
var e = n.getItem(t, "skill");
return this.getNAttackFileByType(e.Type);
},
getNAttackFileByType: function(t) {
switch (t) {
case i.SWORD:
return "Jian_attack_json";

case i.BLADE:
return "Dao_attack_json";

case i.STICK:
return "Gun_attack_json";

case i.WHIP:
return "Bian_attack_json";

case i.HIDDEN_WEAPON:
return "Anqi_attack_json";

case i.NEIGONG:
return "neigong_json";

case i.QINGONG:
return "qinggong_json";

case i.FIST:
return "Quan_attack_json";

default:
return "tongyong_json";
}
},
getTx: function(t) {
var e = n.getItem(t, "skill");
return this.getTxBySkType(e.Type);
},
getTxBySkType: function(t) {
switch (t) {
case i.BLADE:
return "daotx";

case i.SWORD:
return "jiantx";

case i.STICK:
return "guntx";

case i.WHIP:
return "biantx";

case i.HIDDEN_WEAPON:
return "anqitx";

case i.NEIGONG:
return "ngtx";

case i.QINGONG:
return "qgtx";

case i.FIST:
return "quantx";

default:
return "commontx";
}
},
getUltAttackFile: function(t) {
var e = n.getItem(t, "skill");
return this.getUltAttackFileByType(e.Type);
},
getUltAttackFileByType: function(t) {
switch (t) {
case i.SWORD:
return "Jian_skill_json";

case i.BLADE:
return "Dao_skill_json";

case i.STICK:
return "Gun_skill_json";

case i.WHIP:
return "Bian_skill_json";

case i.HIDDEN_WEAPON:
return "Anqi_skill_json";

case i.NEIGONG:
return "neigong_json";

case i.QINGONG:
return "qinggong_json";

case i.FIST:
return "Quan_skill_json";

default:
return "tongyong_json";
}
},
getBlockAndCAId: function(t, e) {
switch (10 * t + e) {
case 44:
case 94:
return {
k: "QuanQ",
f: "quan"
};

case 49:
case 99:
return {
k: "QuanQ",
f: "anqi"
};

case 45:
case 95:
return {
k: "DaoQ",
f: "dao"
};

case 46:
case 96:
return {
k: "GunQ",
f: "gun"
};

case 47:
case 97:
return {
k: "JianQ",
f: "jian"
};

case 48:
case 98:
return {
k: "BianQ",
f: "bian"
};

case 59:
case 69:
case 79:
case 89:
return {
k: "QuanW",
f: "anqi"
};

case 55:
case 65:
case 75:
case 85:
return {
k: "DaoW",
f: "dao"
};

case 56:
case 66:
case 76:
case 86:
return {
k: "GunW",
f: "gun"
};

case 57:
case 67:
case 77:
case 87:
return {
k: "JianW",
f: "jian"
};

case 58:
case 68:
case 78:
case 88:
return {
k: "BianW",
f: "bian"
};

default:
return {
k: "QuanW",
f: "quan"
};
}
},
updateDir: function(t, e) {
var o = t.position.x, i = e.position.x, n = t.getComponent("BattleActor"), a = e.getComponent("BattleActor");
if (o > i) {
n.setDirection(r.ActorDir.LEFT);
a.setDirection(r.ActorDir.RIGHT);
} else {
n.setDirection(r.ActorDir.RIGHT);
a.setDirection(r.ActorDir.LEFT);
}
},
hasEffect: function(t, e, o) {
return cc.assetManager.getBundle(e).get(t, o);
}
};
cc._RF.pop();
}, {
"../battlesystem/SkillTypes": "SkillTypes",
"../gameconfigs/CFMgr": "CFMgr",
"../gui/battle/btcomps/ActorDir": "ActorDir"
} ],