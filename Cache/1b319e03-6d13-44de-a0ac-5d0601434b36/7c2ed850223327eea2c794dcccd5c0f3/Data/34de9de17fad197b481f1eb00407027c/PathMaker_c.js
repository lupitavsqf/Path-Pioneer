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
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">PathMaker – orchestrates path creation states</span><br/><span style=\"color: #94A3B8; font-size: 11px;\">Drives state transitions from start placement to path building to finish.</span>"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">References</span>"}
// @input Component.RenderMeshVisual pathRmv {"hint":"RenderMeshVisual used to display the dotted path trailing behind the player"}
// @input Asset.ObjectPrefab pfbSurfaceDetection {"hint":"Prefab instantiated to perform world-surface ground detection"}
// @input Asset.ObjectPrefab pfbLine {"hint":"Prefab instantiated for the start and finish line objects"}
// @input SceneObject camObj {"hint":"Camera scene object used to determine forward direction during path creation"}
// @input SceneObject camObjOffset {"hint":"Offset scene object applied in front of the camera for path point placement"}
// @input Component.Text pathDistText {"hint":"Text component showing the path distance while building"}
// @input Component.Text finalPathDistText {"hint":"Text component showing the final path distance once creation is complete"}
// @input AssignableType playerPaceCalculator {"hint":"PlayerPaceCalculator providing pace stats during path making"}
// @input AssignableType_1 pathmakingPlayerFeedback {"hint":"PathmakingPlayerFeedback showing the preview joint visual ahead of the player"}
// @input AssignableType_2 ui {"hint":"UI controller used to trigger UI state changes during path creation"}
// @ui {"widget":"separator"}
// @ui {"widget":"label", "label":"<span style=\"color: #60A5FA;\">Settings</span>"}
// @input float placingStartFinishLinesForwardDisplace = 200 {"hint":"Distance in cm to displace start and finish lines forward from the placement point"}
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
var Module = require("../../../../Modules/Src/Assets/Scripts/PathMaker");
Object.setPrototypeOf(script, Module.PathMaker.prototype);
script.__initialize();
let awakeEvent = script.createEvent("OnAwakeEvent");
awakeEvent.bind(() => {
    checkUndefined("pathRmv", []);
    checkUndefined("pfbSurfaceDetection", []);
    checkUndefined("pfbLine", []);
    checkUndefined("camObjOffset", []);
    checkUndefined("pathDistText", []);
    checkUndefined("finalPathDistText", []);
    checkUndefined("playerPaceCalculator", []);
    checkUndefined("pathmakingPlayerFeedback", []);
    checkUndefined("ui", []);
    checkUndefined("placingStartFinishLinesForwardDisplace", []);
    checkUndefined("enableLogging", []);
    checkUndefined("enableLoggingLifecycle", []);
    if (script.onAwake) {
       script.onAwake();
    }
});
