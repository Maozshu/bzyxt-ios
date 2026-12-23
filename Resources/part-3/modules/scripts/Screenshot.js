Screenshot: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "46e81KS+ZJP5YR1W27dbEHZ", "Screenshot");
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
});
Object.defineProperty(o, "__esModule", {
value: !0
});
o.Screenshot = void 0;
var r = t("../../../launchscreen/clipboard"), a = t("../../mgrs/LayerMgr"), s = t("../../models/BytedanceModel"), l = t("../../models/WeiXinQQModel"), c = function(t) {
n(e, t);
function e() {
return null !== t && t.apply(this, arguments) || this;
}
e.prototype.createrScreenShots = function(t) {
var e = new cc.Node();
e.addComponent(cc.Sprite);
e.groupIndex = 5;
e.setSiblingIndex(0);
e.parent = cc.director.getScene();
var o = cc.view.getVisibleSize(), i = this, n = Math.ceil(5 * Math.random());
this.setSpriteFrame(e, "ui/other/share" + n.toString(), !0, function() {
e.x = o.width / 2;
e.y = o.height / 2;
i.newCreaterScreenShots({
width: e.width,
height: e.height
}, function(o) {
t(o);
e.destroy();
});
});
};
e.prototype.getPicByUrl = function(t, e) {
var o = jsb.fileUtils.getWritablePath() + "madherogo", i = new Date(), n = i.getFullYear() + "" + (i.getMonth() + 1) + i.getDate() + i.getHours() + i.getMinutes() + i.getSeconds(), r = o + "/" + (n += ".png");
jsb.fileUtils.isDirectoryExist(o) || jsb.fileUtils.createDirectory(o);
jsb.fileUtils.isFileExist(r) && jsb.fileUtils.removeFile(r);
var a = new XMLHttpRequest();
a.onreadystatechange = function() {
if (4 === a.readyState && 200 === a.status && a.response) {
var e = new Uint8Array(a.response), o = jsb.fileUtils.writeDataToFile(e, r), i = "";
for (var n in jsb.fileUtils) i += n + "|";
cc.log(i);
if (o) {
console.log("截屏成功，fullPath,width,height = ", r);
t(r);
} else cc.error("截屏失败！");
}
};
a.responseType = "arraybuffer";
a.open("GET", e, !0);
a.send();
};
e.prototype.newCreaterScreenShots = function(t, e) {
var o = a.LayerMgr.shotCamera, i = new cc.RenderTexture();
i.initWithSize(t.width, t.height, cc.RenderTexture.DepthStencilFormat.RB_FMT_S8);
o.targetTexture = i;
o.zoomRatio = 4;
o.render();
var n = i.readPixels(), r = i.width, s = i.height, l = this.filpYImage(n, r, s), c = jsb.fileUtils.getWritablePath() + "madherogo", p = new Date(), h = p.getFullYear() + "" + (p.getMonth() + 1) + p.getDate() + p.getHours() + p.getMinutes() + p.getSeconds(), u = c + "/" + (h += ".png");
jsb.fileUtils.isDirectoryExist(c) || jsb.fileUtils.createDirectory(c);
jsb.fileUtils.isFileExist(u) && jsb.fileUtils.removeFile(u);
if (jsb.saveImageData(l, r, s, u)) {
console.log("截屏成功，fullPath,width,height = ", u, r, s);
e(u);
} else cc.error("截屏失败！");
};
e.prototype.filpYImage = function(t, e, o) {
for (var i = new Uint8Array(e * o * 4), n = 4 * e, r = 0; r < o; r++) for (var a = (o - 1 - r) * e * 4, s = r * e * 4, l = 0; l < n; l++) i[s + l] = t[a + l];
return i;
};
e.prototype.copyToClipBoard = function(t) {
cc.sys.isNative ? jsb.copyTextToClipboard(t) : cc.sys.platform == cc.sys.BYTEDANCE_GAME ? s.ByteDanceModel.setClipboardData(t) : cc.sys.platform == cc.sys.WECHAT_GAME || l.WeiXinQQModel.isMiniGame() ? l.WeiXinQQModel.setClipboardData(t) : r.copy(t);
};
e.prototype.saveForBrowser = function(t, e) {
if (cc.sys.isBrowser) {
var o = new Blob([ t ], {
type: "application/json"
}), i = document.createElement("a");
i.download = e;
i.innerHTML = "Download File";
if (null != window.webkitURL) i.href = window.webkitURL.createObjectURL(o); else {
i.href = window.URL.createObjectURL(o);
i.onclick = function() {
document.body.removeChild(i);
};
i.style.display = "none";
document.body.appendChild(i);
}
i.click();
}
};
return e;
}(t("./UIComponent").UIComponent);
o.Screenshot = new c();
cc._RF.pop();
}, {
"../../../launchscreen/clipboard": void 0,
"../../mgrs/LayerMgr": "LayerMgr",
"../../models/BytedanceModel": "BytedanceModel",
"../../models/WeiXinQQModel": "WeiXinQQModel",
"./UIComponent": "UIComponent"
} ],