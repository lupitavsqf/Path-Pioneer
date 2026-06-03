if (script.onAwake) {
    script.onAwake();
    return;
}
function checkUndefined(property, showIfData) {
    for (var i = 0; i < showIfData.length; i++) {
        if (showIfData[i][0] && script[showIfData[i][0]] != showIfData[i][1]) {
            return;
        }
    }
    if (script[property] == undefined) {
        throw new Error("Input " + property + " was not provided for the object " + script.getSceneObject().name);
    }
}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">ProgressBarController – path progress indicator</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Moves the pointer and updates bar material based on walk progress.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">References</span>"}
// @input SceneObject pointer {"hint":"Scene object used as the sliding progress pointer"}
// @input Component.Text textComponent {"hint":"Text component displaying the percentage value"}
// @input Asset.Material[] Mats {"hint":"Array of materials used for visual state representation"}
// @input Asset.Material BarMat {"hint":"Bar material whose currentPosition parameter tracks walk progress"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Settings</span>"}
// @input float initialProgress {"hint":"Starting progress value shown before walking begins"}
// @input float globalOpacity = 1 {"hint":"Global opacity multiplier applied to bar materials"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Layout</span>"}
// @input Component.ScreenTransform startPosScreenTransform {"hint":"ScreenTransform marking the leftmost position of the progress bar"}
// @input Component.ScreenTransform endPosScreenTransform {"hint":"ScreenTransform marking the rightmost position of the progress bar"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Logging</span>"}
// @input bool enableLogging {"hint":"Enable general logging"}
// @input bool enableLoggingLifecycle {"hint":"Enable lifecycle logging (onAwake, onStart, onUpdate, onDestroy)"}
if (!global.BaseScriptComponent) {
    function BaseScriptComponent() {}
    global.BaseScriptComponent = BaseScriptComponent;
    global.BaseScriptComponent.prototype = Object.getPrototypeOf(script);
    global.BaseScriptComponent.prototype.__initialize = function () {};
    global.BaseScriptComponent.getTypeName = function () {
        throw new Error("Cannot get type name from the class, not decorated with @component");
    };
}
var Module = require("../../../../Modules/Src/Assets/Scripts/ProgressBarController");
Object.setPrototypeOf(script, Module.ProgressBarController.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("pointer", []);
    checkUndefined("textComponent", []);
    checkUndefined("Mats", []);
    checkUndefined("BarMat", []);
    checkUndefined("initialProgress", []);
    checkUndefined("globalOpacity", []);
    checkUndefined("startPosScreenTransform", []);
    checkUndefined("endPosScreenTransform", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
