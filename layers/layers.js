var wms_layers = [];

var lyr_Raster_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://mapy.geoportal.gov.pl/wss/service/PZGIK/ORTO/WMS/StandardResolution",
                              attributions: ' ',
                              params: {
                                "LAYERS": "Raster",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Raster',
                            popuplayertitle: 'Raster',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_Raster_0, 0]);
var format_ZmianaPokrycia20002024_1 = new ol.format.GeoJSON();
var features_ZmianaPokrycia20002024_1 = format_ZmianaPokrycia20002024_1.readFeatures(json_ZmianaPokrycia20002024_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZmianaPokrycia20002024_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZmianaPokrycia20002024_1.addFeatures(features_ZmianaPokrycia20002024_1);
var lyr_ZmianaPokrycia20002024_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZmianaPokrycia20002024_1, 
                style: style_ZmianaPokrycia20002024_1,
                popuplayertitle: 'ZmianaPokrycia2000-2024',
                interactive: true,
    title: 'ZmianaPokrycia2000-2024<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_0.png" /> -87,9 - -80<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_1.png" /> -80 - -60<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_2.png" /> -60 - -40<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_3.png" /> -40 - -20<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_4.png" /> -20 - 0<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_5.png" /> 0 - 20<br />\
    <img src="styles/legend/ZmianaPokrycia20002024_1_6.png" /> 20 - 27,2<br />' });
var format_ZmianaPokrycia19402000_2 = new ol.format.GeoJSON();
var features_ZmianaPokrycia19402000_2 = format_ZmianaPokrycia19402000_2.readFeatures(json_ZmianaPokrycia19402000_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZmianaPokrycia19402000_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZmianaPokrycia19402000_2.addFeatures(features_ZmianaPokrycia19402000_2);
var lyr_ZmianaPokrycia19402000_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZmianaPokrycia19402000_2, 
                style: style_ZmianaPokrycia19402000_2,
                popuplayertitle: 'ZmianaPokrycia1940-2000',
                interactive: true,
    title: 'ZmianaPokrycia1940-2000<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_0.png" /> -76,318807 - -60<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_1.png" /> -60 - -40<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_2.png" /> -40 - -20<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_3.png" /> -20 - 0<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_4.png" /> 0 - 20<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_5.png" /> 20 - 40<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_6.png" /> 40 - 60<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_7.png" /> 60 - 80<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_8.png" /> 80 - 100<br />\
    <img src="styles/legend/ZmianaPokrycia19402000_2_9.png" /> 100 - 100,000021<br />' });
var format_PokrycieOkresowe_3 = new ol.format.GeoJSON();
var features_PokrycieOkresowe_3 = format_PokrycieOkresowe_3.readFeatures(json_PokrycieOkresowe_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PokrycieOkresowe_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PokrycieOkresowe_3.addFeatures(features_PokrycieOkresowe_3);
var lyr_PokrycieOkresowe_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PokrycieOkresowe_3, 
                style: style_PokrycieOkresowe_3,
                popuplayertitle: 'PokrycieOkresowe',
                interactive: true,
                title: '<img src="styles/legend/PokrycieOkresowe_3.png" /> PokrycieOkresowe'
            });
var format_PokrycieCige_4 = new ol.format.GeoJSON();
var features_PokrycieCige_4 = format_PokrycieCige_4.readFeatures(json_PokrycieCige_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PokrycieCige_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PokrycieCige_4.addFeatures(features_PokrycieCige_4);
var lyr_PokrycieCige_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PokrycieCige_4, 
                style: style_PokrycieCige_4,
                popuplayertitle: 'PokrycieCiągłe',
                interactive: true,
                title: '<img src="styles/legend/PokrycieCige_4.png" /> PokrycieCiągłe'
            });
var format_Przebieg2024_5 = new ol.format.GeoJSON();
var features_Przebieg2024_5 = format_Przebieg2024_5.readFeatures(json_Przebieg2024_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Przebieg2024_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Przebieg2024_5.addFeatures(features_Przebieg2024_5);
var lyr_Przebieg2024_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Przebieg2024_5, 
                style: style_Przebieg2024_5,
                popuplayertitle: 'Przebieg2024',
                interactive: true,
                title: '<img src="styles/legend/Przebieg2024_5.png" /> Przebieg2024'
            });
var format_Przebieg2000_6 = new ol.format.GeoJSON();
var features_Przebieg2000_6 = format_Przebieg2000_6.readFeatures(json_Przebieg2000_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Przebieg2000_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Przebieg2000_6.addFeatures(features_Przebieg2000_6);
var lyr_Przebieg2000_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Przebieg2000_6, 
                style: style_Przebieg2000_6,
                popuplayertitle: 'Przebieg2000',
                interactive: true,
                title: '<img src="styles/legend/Przebieg2000_6.png" /> Przebieg2000'
            });
var format_Przebieg1940_7 = new ol.format.GeoJSON();
var features_Przebieg1940_7 = format_Przebieg1940_7.readFeatures(json_Przebieg1940_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Przebieg1940_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Przebieg1940_7.addFeatures(features_Przebieg1940_7);
var lyr_Przebieg1940_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Przebieg1940_7, 
                style: style_Przebieg1940_7,
                popuplayertitle: 'Przebieg1940',
                interactive: true,
                title: '<img src="styles/legend/Przebieg1940_7.png" /> Przebieg1940'
            });

lyr_Raster_0.setVisible(true);lyr_ZmianaPokrycia20002024_1.setVisible(true);lyr_ZmianaPokrycia19402000_2.setVisible(true);lyr_PokrycieOkresowe_3.setVisible(true);lyr_PokrycieCige_4.setVisible(true);lyr_Przebieg2024_5.setVisible(true);lyr_Przebieg2000_6.setVisible(true);lyr_Przebieg1940_7.setVisible(true);
var layersList = [lyr_Raster_0,lyr_ZmianaPokrycia20002024_1,lyr_ZmianaPokrycia19402000_2,lyr_PokrycieOkresowe_3,lyr_PokrycieCige_4,lyr_Przebieg2024_5,lyr_Przebieg2000_6,lyr_Przebieg1940_7];
lyr_ZmianaPokrycia20002024_1.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'ZmianaAV': 'ZmianaAV', 'ZmianaVS': 'ZmianaVS', });
lyr_ZmianaPokrycia19402000_2.set('fieldAliases', {'Id': 'Id', 'GRID_ID': 'GRID_ID', 'PERCENTAGE': 'PERCENTAGE', 'PERCENTA_1': 'PERCENTA_1', 'PERCENTA_2': 'PERCENTA_2', 'ZmianaAV': 'ZmianaAV', 'ZmianaVS': 'ZmianaVS', });
lyr_PokrycieOkresowe_3.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'perimeter': 'perimeter', 'compactnes': 'compactnes', 'area': 'area', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_2': 'ID_2', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Ar_1': 'Shape_Ar_1', 'area_2': 'area_2', 'Perimeter_': 'Perimeter_', 'compactn_1': 'compactn_1', });
lyr_PokrycieCige_4.set('fieldAliases', {'FID_mapa_a': 'FID_mapa_a', 'Id': 'Id', 'FID_VMAP_o': 'FID_VMAP_o', 'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID_1': 'ID_1', 'FID_Sentin': 'FID_Sentin', 'Id_12': 'Id_12', 'gridcode': 'gridcode', 'InPoly_FID': 'InPoly_FID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_Przebieg2024_5.set('fieldAliases', {'Id': 'Id', 'gridcode': 'gridcode', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'InPoly_FID': 'InPoly_FID', 'area': 'area', 'perimeter': 'perimeter', 'compactnes': 'compactnes', });
lyr_Przebieg2000_6.set('fieldAliases', {'DLUG_BRZEG': 'DLUG_BRZEG', 'DLUGOSC': 'DLUGOSC', 'DOKLADNOSC': 'DOKLADNOSC', 'DOSTEPNOSC': 'DOSTEPNOSC', 'GLEBOKOSC': 'GLEBOKOSC', 'ISTNIENIE': 'ISTNIENIE', 'KAT_HYDRO': 'KAT_HYDRO', 'KAT_PLYWU': 'KAT_PLYWU', 'KAT_POJEMN': 'KAT_POJEMN', 'KAT_POLOZ': 'KAT_POLOZ', 'KAT_WODY': 'KAT_WODY', 'NAJW_WYS': 'NAJW_WYS', 'NAZWA': 'NAZWA', 'OBIEKT': 'OBIEKT', 'OPR_UPUST': 'OPR_UPUST', 'OPR_ZBURZ': 'OPR_ZBURZ', 'POCH_HYDRO': 'POCH_HYDRO', 'PRED_PRZEP': 'PRED_PRZEP', 'SREDNIA_GL': 'SREDNIA_GL', 'STAT_EKSPL': 'STAT_EKSPL', 'SZEROKOSC': 'SZEROKOSC', 'TAJNOSC': 'TAJNOSC', 'TYP_AKWED': 'TYP_AKWED', 'TYP_WYBRZ': 'TYP_WYBRZ', 'ZN_ORIENT': 'ZN_ORIENT', 'POWIERZCHN': 'POWIERZCHN', 'ID': 'ID', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'area': 'area', 'Perimeter': 'Perimeter', 'compactnes': 'compactnes', });
lyr_Przebieg1940_7.set('fieldAliases', {'Id': 'Id', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'perimeter': 'perimeter', 'compactnes': 'compactnes', 'area': 'area', });
lyr_ZmianaPokrycia20002024_1.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'ZmianaAV': 'TextEdit', 'ZmianaVS': 'TextEdit', });
lyr_ZmianaPokrycia19402000_2.set('fieldImages', {'Id': 'Range', 'GRID_ID': 'TextEdit', 'PERCENTAGE': 'TextEdit', 'PERCENTA_1': 'TextEdit', 'PERCENTA_2': 'TextEdit', 'ZmianaAV': 'TextEdit', 'ZmianaVS': 'TextEdit', });
lyr_PokrycieOkresowe_3.set('fieldImages', {'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'perimeter': 'TextEdit', 'compactnes': 'TextEdit', 'area': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_2': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Ar_1': 'TextEdit', 'area_2': 'TextEdit', 'Perimeter_': 'TextEdit', 'compactn_1': 'TextEdit', });
lyr_PokrycieCige_4.set('fieldImages', {'FID_mapa_a': 'TextEdit', 'Id': 'TextEdit', 'FID_VMAP_o': 'TextEdit', 'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID_1': 'TextEdit', 'FID_Sentin': 'TextEdit', 'Id_12': 'TextEdit', 'gridcode': 'TextEdit', 'InPoly_FID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_Przebieg2024_5.set('fieldImages', {'Id': 'TextEdit', 'gridcode': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'InPoly_FID': 'TextEdit', 'area': 'TextEdit', 'perimeter': 'TextEdit', 'compactnes': 'TextEdit', });
lyr_Przebieg2000_6.set('fieldImages', {'DLUG_BRZEG': 'TextEdit', 'DLUGOSC': 'TextEdit', 'DOKLADNOSC': 'TextEdit', 'DOSTEPNOSC': 'TextEdit', 'GLEBOKOSC': 'TextEdit', 'ISTNIENIE': 'TextEdit', 'KAT_HYDRO': 'TextEdit', 'KAT_PLYWU': 'TextEdit', 'KAT_POJEMN': 'TextEdit', 'KAT_POLOZ': 'TextEdit', 'KAT_WODY': 'TextEdit', 'NAJW_WYS': 'TextEdit', 'NAZWA': 'TextEdit', 'OBIEKT': 'TextEdit', 'OPR_UPUST': 'TextEdit', 'OPR_ZBURZ': 'TextEdit', 'POCH_HYDRO': 'TextEdit', 'PRED_PRZEP': 'TextEdit', 'SREDNIA_GL': 'TextEdit', 'STAT_EKSPL': 'TextEdit', 'SZEROKOSC': 'TextEdit', 'TAJNOSC': 'TextEdit', 'TYP_AKWED': 'TextEdit', 'TYP_WYBRZ': 'TextEdit', 'ZN_ORIENT': 'TextEdit', 'POWIERZCHN': 'TextEdit', 'ID': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'area': 'TextEdit', 'Perimeter': 'TextEdit', 'compactnes': 'TextEdit', });
lyr_Przebieg1940_7.set('fieldImages', {'Id': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'perimeter': 'TextEdit', 'compactnes': 'TextEdit', 'area': 'TextEdit', });
lyr_ZmianaPokrycia20002024_1.set('fieldLabels', {'Id': 'no label', 'GRID_ID': 'no label', 'PERCENTAGE': 'no label', 'PERCENTA_1': 'no label', 'PERCENTA_2': 'no label', 'ZmianaAV': 'no label', 'ZmianaVS': 'no label', });
lyr_ZmianaPokrycia19402000_2.set('fieldLabels', {'Id': 'no label', 'GRID_ID': 'no label', 'PERCENTAGE': 'no label', 'PERCENTA_1': 'no label', 'PERCENTA_2': 'no label', 'ZmianaAV': 'no label', 'ZmianaVS': 'no label', });
lyr_PokrycieOkresowe_3.set('fieldLabels', {'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'perimeter': 'no label', 'compactnes': 'no label', 'area': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_2': 'no label', 'Shape_Le_1': 'no label', 'Shape_Ar_1': 'no label', 'area_2': 'no label', 'Perimeter_': 'no label', 'compactn_1': 'no label', });
lyr_PokrycieCige_4.set('fieldLabels', {'FID_mapa_a': 'no label', 'Id': 'no label', 'FID_VMAP_o': 'no label', 'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID_1': 'no label', 'FID_Sentin': 'no label', 'Id_12': 'no label', 'gridcode': 'no label', 'InPoly_FID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_Przebieg2024_5.set('fieldLabels', {'Id': 'no label', 'gridcode': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'InPoly_FID': 'no label', 'area': 'no label', 'perimeter': 'no label', 'compactnes': 'no label', });
lyr_Przebieg2000_6.set('fieldLabels', {'DLUG_BRZEG': 'no label', 'DLUGOSC': 'no label', 'DOKLADNOSC': 'no label', 'DOSTEPNOSC': 'no label', 'GLEBOKOSC': 'no label', 'ISTNIENIE': 'no label', 'KAT_HYDRO': 'no label', 'KAT_PLYWU': 'no label', 'KAT_POJEMN': 'no label', 'KAT_POLOZ': 'no label', 'KAT_WODY': 'no label', 'NAJW_WYS': 'no label', 'NAZWA': 'no label', 'OBIEKT': 'no label', 'OPR_UPUST': 'no label', 'OPR_ZBURZ': 'no label', 'POCH_HYDRO': 'no label', 'PRED_PRZEP': 'no label', 'SREDNIA_GL': 'no label', 'STAT_EKSPL': 'no label', 'SZEROKOSC': 'no label', 'TAJNOSC': 'no label', 'TYP_AKWED': 'no label', 'TYP_WYBRZ': 'no label', 'ZN_ORIENT': 'no label', 'POWIERZCHN': 'no label', 'ID': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'area': 'no label', 'Perimeter': 'no label', 'compactnes': 'no label', });
lyr_Przebieg1940_7.set('fieldLabels', {'Id': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'perimeter': 'no label', 'compactnes': 'no label', 'area': 'no label', });
lyr_Przebieg1940_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});