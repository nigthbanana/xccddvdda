
        

function GetOffData( arg )
{
	//alert( arg );

	window.ReadDataV4_b64 = ReadDataV4_b64;
	window.OfftDataIsReady = OfftDataIsReady;

 	GetOffData_Async('/offdata.bytes');


}

async function GetOffData_Async(str) {
    let response = await fetch(str);
     
    let data = await response.arrayBuffer();
    //alert(data.byteLength);
    //console.log(data);


	const convertedData = new Uint8Array(data);

	console.log(convertedData);


    OfflineCacheobject.Deserialize (convertedData);
}

 
 function OfftDataIsReady( ) {
 			 
		    return OfflineCacheobject.isReady;
}


 function ReadDataV4_b64(  START,   LONGITUD) {
 			console.log ("ReadDataV4_b64..." +START + "   "+LONGITUD);

			let data = OfflineCacheobject.cache_dat_bytes.slice(START, START+LONGITUD); 

			let data_b64 = ENC_lib.Uint8ToBase64(data);
		    
		    return data_b64;
}




  

class OfflineCacheobject {

            static isReady = false;
            static items_xml_bytes = new Uint8Array();
            static cache_inf_bytes = new Uint8Array();
            static cache_dat_bytes = new Uint8Array();


			static Deserialize ( OfflineData_Uint8Array )            {
			   
						 
			 
			                let pos = 0;



			                let head = OfflineData_Uint8Array.slice(pos, pos+128); 
			                pos += 128;
			                
			                
			                console.log("Head  " + head);

			 

			                let items_xml_length = OfflineData_Uint8Array.slice(pos, pos+32);  
			                pos += 32;
			  				let items_xml_length_Int = BitConverter.ToInt(items_xml_length);

			                console.log("items_xml_length_Int  " + items_xml_length_Int);




			                let items_xml_bytes = OfflineData_Uint8Array.slice(pos, pos+items_xml_length_Int); 
			                pos += items_xml_length_Int;
			 
			                console.log("items_xml_bytes  " + items_xml_bytes);





			                 /*-------------------------*/



			 				let cache_dat_length = OfflineData_Uint8Array.slice(pos, pos+32);  
			                pos += 32;
			  				let cache_dat_length_Int = BitConverter.ToInt(cache_dat_length);

			 
			                console.log("cache_dat_length_Int  " + cache_dat_length_Int);




			                let cache_dat_bytes = OfflineData_Uint8Array.slice(pos, pos+cache_dat_length_Int); 
			                pos += cache_dat_length_Int;
			 				//console.log("cache_dat_bytes  " + cache_dat_bytes);
			                //alert("cache_dat_bytes  " + cache_dat_bytes);



			                 /*-------------------------*/






			 				let cache_inf_length = OfflineData_Uint8Array.slice(pos, pos+32);  
			                pos += 32;
			  				let cache_inf_length_Int = BitConverter.ToInt(cache_inf_length);

			                console.log("cache_inf_length_Int  " + cache_inf_length_Int);






			                let cache_inf_bytes = OfflineData_Uint8Array.slice(pos, pos+cache_inf_length_Int); 
			                pos += cache_inf_length_Int;
			 
							console.log("cache_inf_bytes  " + cache_inf_bytes);


			                 /*-------------------------*/


			                 OfflineCacheobject.isReady = true;
			                 OfflineCacheobject.items_xml_bytes = items_xml_bytes;
			                 OfflineCacheobject.cache_inf_bytes = cache_inf_bytes;
			                 OfflineCacheobject.cache_dat_bytes = cache_dat_bytes;



			                 OfflineCacheobject.Retrieve_items_xml_bytes_TARGET (ENC_lib.Uint8ToBase64( items_xml_bytes));
			                 OfflineCacheobject.Retrieve_cache_inf_bytes_TARGET (ENC_lib.Uint8ToBase64(cache_inf_bytes));
			                 //OfflineCacheobject.Retrieve_cache_dat_bytes_TARGET (ENC_lib.Uint8ToBase64(cache_dat_bytes));


		}
 


         static Retrieve_items_xml_bytes_TARGET (s) {

				window.unityInstance.SendMessage('MainAppFunctions', 'Retrieve_items_xml_bytes_TARGET', s);
         }
         static Retrieve_cache_inf_bytes_TARGET (s) {

				window.unityInstance.SendMessage('MainAppFunctions', 'Retrieve_cache_inf_bytes_TARGET', s);
         }
         static Retrieve_cache_dat_bytes_TARGET (s) {

				window.unityInstance.SendMessage('MainAppFunctions', 'Retrieve_cache_dat_bytes_TARGET', s);
         }

 


}
 


class BitConverter{
    static  GetBytes(int) {
        var b = new Buffer(8)
        b[0] = int;
        b[1] = int >> 8
        b[2] = int >> 16
        b[3] = int >> 24
        return b
    }
    static  ToInt(buffer) {
        return (buffer[0] | buffer[1]<<8 | buffer[2] << 16 | buffer[3] << 24) >>> 0;
    }
}


class ENC_lib{
	static  Uint8ToBase64(u8Arr){
	  var CHUNK_SIZE = 0x8000; //arbitrary number
	  var index = 0;
	  var length = u8Arr.length;
	  var result = '';
	  var slice;
	  while (index < length) {
	    slice = u8Arr.subarray(index, Math.min(index + CHUNK_SIZE, length)); 
	    result += String.fromCharCode.apply(null, slice);
	    index += CHUNK_SIZE;
	  }
	  return btoa(result);
	}
}
