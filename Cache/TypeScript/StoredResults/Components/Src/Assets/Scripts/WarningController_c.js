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
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">WarningController – speed warning overlay</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Toggles the warning render layer when the player exceeds the speed limit.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Cameras</span>"}
// @input Component.Camera mainCamera {"hint":"Main world-space camera whose render layer is switched when warning is active"}
// @input Component.Camera mainCameraCapture {"hint":"Capture variant of the main camera, toggled in sync with mainCamera"}
// @input Component.Camera orthoCamera {"hint":"Ortho camera displayed when warning is inactive"}
// @input Component.Camera orthoCameraCapture {"hint":"Capture variant of the ortho camera, toggled in sync with orthoCamera"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Visuals</span>"}
// @input SceneObject warningVisual {"hint":"Scene object whose layer is used as the warning render layer"}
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
var Module = require("../../../../Modules/Src/Assets/Scripts/WarningController");
Object.setPrototypeOf(script, Module.WarningController.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("mainCamera", []);
    checkUndefined("mainCameraCapture", []);
    checkUndefined("orthoCamera", []);
    checkUndefined("orthoCameraCapture", []);
    checkUndefined("warningVisual", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
