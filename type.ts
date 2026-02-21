const SDK = globalThis.SDK;

	const PLUGIN_CLASS = SDK.Plugins.EMI_INDO_AdMobMediation;
	
	PLUGIN_CLASS.Type = class EMI_INDO_AdMobMediationPluginType extends SDK.ITypeBase
	{
		constructor(sdkPlugin: SDK.IPluginBase, iObjectType: SDK.IObjectType)
		{
			super(sdkPlugin, iObjectType);
		}
	};
	
	export {}