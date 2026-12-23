MeridianFactory: [ function(t, e) {
"use strict";
cc._RF.push(e, "f9d54/cEPhCgL8+rkcZoRhl", "MeridianFactory");
var o = t("./Acupoint"), i = t("../ConfigMgr"), n = {
createAcpt: function(t, e) {
i.getItem(t, "acupoint").effect[0];
return new o(t, e);
}
};
e.exports = n;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Acupoint": "Acupoint"
} ],