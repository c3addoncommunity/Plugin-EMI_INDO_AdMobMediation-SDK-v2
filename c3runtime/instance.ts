const C3 = globalThis.C3;

class EMI_INDO_AdMobMediationInstance extends globalThis.ISDKInstanceBase
{
	

	constructor()
	{
		super();
		
		// Initialise object properties
		// this._testProperty = 0;
		
		const properties = this._getInitProperties();
		if (properties)		// note properties may be null in some cases
		{
			// this._testProperty = properties[0] as number;
		}
	}
	
	_release()
	{
		super._release();
	}

	_setTestProperty(n: number)
	{
		// this._testProperty = n;
	}

	_getTestProperty()
	{
		// return this._testProperty;
	}
	
	_saveToJson()
	{
		return {
			// data to be saved for savegames
		};
	}
	
	_loadFromJson(o: any)
	{
		// load state for savegames
	}
};

C3.Plugins.EMI_INDO_AdMobMediation.Instance = EMI_INDO_AdMobMediationInstance;

export type { EMI_INDO_AdMobMediationInstance as SDKInstanceClass };