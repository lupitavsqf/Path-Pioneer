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
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">LensInitializer – bootstraps the lens session</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Caches camera height and orchestrates path making and walking.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">References</span>"}
// @input AssignableType ui {"hint":"UI controller managing all in-lens UI panels"}
// @input AssignableType_1 tutorialController {"hint":"TutorialController that plays the onboarding tutorial sequence"}
// @input AssignableType_2 pathMaker {"hint":"PathMaker component that handles path creation state machine"}
// @input AssignableType_3 pathWalker {"hint":"PathWalker component that handles the path walking experience"}
// @input SceneObject camSo {"hint":"Camera scene object used to compute the player ground offset"}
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
var Module = require("../../../../Modules/Src/Assets/Scripts/LensInitializer");
Object.setPrototypeOf(script, Module.LensInitializer.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("ui", []);
    checkUndefined("tutorialController", []);
    checkUndefined("pathMaker", []);
    checkUndefined("pathWalker", []);
    checkUndefined("camSo", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
