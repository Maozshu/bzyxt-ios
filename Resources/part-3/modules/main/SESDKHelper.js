SESDKHelper: [ function(e, t, i) {
"use strict";
cc._RF.push(t, "5e204KX0V5KvruvaqBuOUCd", "SESDKHelper");
Object.defineProperty(i, "__esModule", {
value: !0
});
i.SESDKHelper = void 0;
var r = function() {
function e() {}
Object.defineProperty(e, "sdk", {
get: function() {
var e;
return null === (e = globalThis.PlatformApi) || void 0 === e ? void 0 : e.se;
},
enumerable: !1,
configurable: !0
});
e.reportRegister = function() {
var e = this.sdk;
e && e.trackRegister && e.trackRegister();
};
e.connectTE = function(e) {
var t = this.sdk;
t && t.setSuperProperties && t.setSuperProperties("te_distinct_id", e);
};
return e;
}();
i.SESDKHelper = r;
cc._RF.pop();
}, {} ],