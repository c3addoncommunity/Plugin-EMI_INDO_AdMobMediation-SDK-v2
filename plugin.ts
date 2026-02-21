const SDK = globalThis.SDK;

	////////////////////////////////////////////
	// The plugin ID is how Construct identifies different kinds of plugins.
	// *** NEVER CHANGE THE PLUGIN ID! ***
	// If you change the plugin ID after releasing the plugin, Construct will think it is an entirely different
	// plugin and assume it is incompatible with the old one, and YOU WILL BREAK ALL EXISTING PROJECTS USING THE PLUGIN.
	// Only the plugin name is displayed in the editor, so to rename your plugin change the name but NOT the ID.
	// If you want to completely replace a plugin, make it deprecated (it will be hidden but old projects keep working),
	// and create an entirely new plugin with a different plugin ID.
	const PLUGIN_ID = "EMI_INDO_AdMobMediation";
	////////////////////////////////////////////
	
	const PLUGIN_CATEGORY = "monetisation";
	
	const PLUGIN_CLASS = SDK.Plugins.EMI_INDO_AdMobMediation = class EMI_INDO_AdMobMediation extends SDK.IPluginBase
	{
		constructor()
		{
			super(PLUGIN_ID);
			
			SDK.Lang.PushContext("plugins." + PLUGIN_ID.toLowerCase());
			
			this._info.SetName(globalThis.lang(".name"));
			this._info.SetDescription(globalThis.lang(".description"));
			this._info.SetCategory(PLUGIN_CATEGORY);
			this._info.SetAuthor("EMI_INDO");
			this._info.SetHelpUrl(globalThis.lang(".help-url"));
			this._info.SetIsSingleGlobal(true);
			this._info.SetRuntimeModuleMainScript("c3runtime/main.js");


            const KEY_APPLOVIN = new SDK.PluginProperty("text", "KEY-APPLOVIN", "AppLovin SDK Key");
            const ENABLE_APPLOVIN = new SDK.PluginProperty("check", "ENABLE-APPLOVIN", false);
            const ENABLE_FACEBOOK = new SDK.PluginProperty("check", "ENABLE-FACEBOOK", false);
            const ENABLE_UNITY = new SDK.PluginProperty("check", "ENABLE-UNITY", false);
            const ENABLE_VUNGLE = new SDK.PluginProperty("check", "ENABLE-VUNGLE", false);
            const ENABLE_IRONSOURCE = new SDK.PluginProperty("check", "ENABLE-IRONSOURCE", false);

            const VER_ANDROID_APPLOVIN = new SDK.PluginProperty("text", "ANDROID-APPLOVIN", "13.5.0.0");
            const VER_ANDROID_FACEBOOK = new SDK.PluginProperty("text", "ANDROID-FACEBOOK", "6.20.0.0");
            const VER_ANDROID_UNITY = new SDK.PluginProperty("text", "ANDROID-UNITY", "4.16.4.0");
            const VER_ANDROID_VUNGLE = new SDK.PluginProperty("text", "ANDROID-VUNGLE", "7.8.5.2.0");
            const VER_ANDROID_IRONSOURCE = new SDK.PluginProperty("text", "ANDROID-IRONSOURCE", "9.2.0.0");

            const VER_IOS_APPLOVIN = new SDK.PluginProperty("text", "IOS-APPLOVIN", "13.5.0.0");
            const VER_IOS_FACEBOOK = new SDK.PluginProperty("text", "IOS-FACEBOOK", "6.20.0.0");
            const VER_IOS_UNITY = new SDK.PluginProperty("text", "IOS-UNITY", "4.16.4.0");
            const VER_IOS_VUNGLE = new SDK.PluginProperty("text", "IOS-VUNGLE", "7.8.0.6.0");
            const VER_IOS_IRONSOURCE = new SDK.PluginProperty("text", "IOS-IRONSOURCE", "9.2.0.0.0");


			
			SDK.Lang.PushContext(".properties");
			
			this._info.SetProperties([
                new SDK.PluginProperty("group", "applovin"),
                ENABLE_APPLOVIN,
                KEY_APPLOVIN,
                VER_ANDROID_APPLOVIN,
                VER_IOS_APPLOVIN,

                new SDK.PluginProperty("group", "facebook-meta"),
                ENABLE_FACEBOOK,
                VER_ANDROID_FACEBOOK,
                VER_IOS_FACEBOOK,

                new SDK.PluginProperty("group", "unity"),
                ENABLE_UNITY,
                VER_ANDROID_UNITY,
                VER_IOS_UNITY,

                new SDK.PluginProperty("group", "vungle-liftoff"),
                ENABLE_VUNGLE,
                VER_ANDROID_VUNGLE,
                VER_IOS_VUNGLE,

                new SDK.PluginProperty("group", "ironsource"),
                ENABLE_IRONSOURCE,
                VER_ANDROID_IRONSOURCE,
                VER_IOS_IRONSOURCE,

				
			]);

            this._info.AddCordovaPluginReference(
            {
                id: "admob-mediation-suite",
                version: "1.0.0",
                plugin: this,
                platform: "android",
                variables: [
                        ["ENABLE_APPLOVIN", ENABLE_APPLOVIN],
                        ["KEY_APPLOVIN", KEY_APPLOVIN],
                        ["VER_ANDROID_APPLOVIN", VER_ANDROID_APPLOVIN],

                        ["ENABLE_FACEBOOK", ENABLE_FACEBOOK],
                        ["VER_ANDROID_FACEBOOK", VER_ANDROID_FACEBOOK],

                        ["ENABLE_UNITY", ENABLE_UNITY],
                        ["VER_ANDROID_UNITY", VER_ANDROID_UNITY],

                        ["ENABLE_VUNGLE", ENABLE_VUNGLE],
                        ["VER_ANDROID_VUNGLE", VER_ANDROID_VUNGLE],

                        ["ENABLE_IRONSOURCE", ENABLE_IRONSOURCE],
                        ["VER_ANDROID_IRONSOURCE", VER_ANDROID_IRONSOURCE],
                    ]
            });




            this._info.AddCordovaPluginReference(
            {
                id: "admob-mediation-suite",
                version: "1.0.0",
                plugin: this,
                platform: "ios",
                variables: [
                        ["ENABLE_APPLOVIN", ENABLE_APPLOVIN],
                        ["KEY_APPLOVIN", KEY_APPLOVIN],
                        ["VER_IOS_APPLOVIN", VER_IOS_APPLOVIN],

                        ["ENABLE_FACEBOOK", ENABLE_FACEBOOK],
                        ["VER_IOS_FACEBOOK", VER_IOS_FACEBOOK],

                        ["ENABLE_UNITY", ENABLE_UNITY],
                        ["VER_IOS_UNITY", VER_IOS_UNITY],

                        ["ENABLE_VUNGLE", ENABLE_VUNGLE],
                        ["VER_IOS_VUNGLE", VER_IOS_VUNGLE],

                        ["ENABLE_IRONSOURCE", ENABLE_IRONSOURCE],
                        ["VER_IOS_IRONSOURCE", VER_IOS_IRONSOURCE],
                    ]
            });
			
            
			SDK.Lang.PopContext();		// .properties
			
			SDK.Lang.PopContext();
		}
	};
	
	PLUGIN_CLASS.Register(PLUGIN_ID, PLUGIN_CLASS);
	
	export type { PLUGIN_CLASS as SDKPluginClass };