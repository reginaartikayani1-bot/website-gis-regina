var wms_layers = [];

var format_Buffered_0 = new ol.format.GeoJSON();
var features_Buffered_0 = format_Buffered_0.readFeatures(json_Buffered_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Buffered_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Buffered_0.addFeatures(features_Buffered_0);
var lyr_Buffered_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Buffered_0, 
                style: style_Buffered_0,
                popuplayertitle: 'Buffered',
                interactive: true,
                title: '<img src="styles/legend/Buffered_0.png" /> Buffered'
            });

        var lyr_OSMStandard_1 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ADMINISTRASIKECAMATAN_AR_50K_2 = new ol.format.GeoJSON();
var features_ADMINISTRASIKECAMATAN_AR_50K_2 = format_ADMINISTRASIKECAMATAN_AR_50K_2.readFeatures(json_ADMINISTRASIKECAMATAN_AR_50K_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ADMINISTRASIKECAMATAN_AR_50K_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ADMINISTRASIKECAMATAN_AR_50K_2.addFeatures(features_ADMINISTRASIKECAMATAN_AR_50K_2);
var lyr_ADMINISTRASIKECAMATAN_AR_50K_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ADMINISTRASIKECAMATAN_AR_50K_2, 
                style: style_ADMINISTRASIKECAMATAN_AR_50K_2,
                popuplayertitle: 'ADMINISTRASIKECAMATAN_AR_50K',
                interactive: true,
    title: 'ADMINISTRASIKECAMATAN_AR_50K<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_2_0.png" /> 13000 - 18000<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_2_1.png" /> 18000 - 24000<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_2_2.png" /> 24000 - 28000<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_2_3.png" /> 28000 - 34000<br />\
    <img src="styles/legend/ADMINISTRASIKECAMATAN_AR_50K_2_4.png" /> 34000 - 45000<br />' });
var format_Centroids_3 = new ol.format.GeoJSON();
var features_Centroids_3 = format_Centroids_3.readFeatures(json_Centroids_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centroids_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centroids_3.addFeatures(features_Centroids_3);
var lyr_Centroids_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centroids_3, 
                style: style_Centroids_3,
                popuplayertitle: 'Centroids',
                interactive: true,
                title: '<img src="styles/legend/Centroids_3.png" /> Centroids'
            });

lyr_Buffered_0.setVisible(true);lyr_OSMStandard_1.setVisible(true);lyr_ADMINISTRASIKECAMATAN_AR_50K_2.setVisible(true);lyr_Centroids_3.setVisible(true);
var layersList = [lyr_Buffered_0,lyr_OSMStandard_1,lyr_ADMINISTRASIKECAMATAN_AR_50K_2,lyr_Centroids_3];
lyr_Buffered_0.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'Data_Excel — Sheet1_Jumlah_Penduduk', 'Data_Excel — Sheet1_Luas_KM2': 'Data_Excel — Sheet1_Luas_KM2', 'Data_Excel — Sheet1_Jumlah_Desa': 'Data_Excel — Sheet1_Jumlah_Desa', 'Data_Excel — Sheet1_Kepadatan': 'Data_Excel — Sheet1_Kepadatan', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_2.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'Data_Excel — Sheet1_Jumlah_Penduduk', 'Data_Excel — Sheet1_Luas_KM2': 'Data_Excel — Sheet1_Luas_KM2', 'Data_Excel — Sheet1_Jumlah_Desa': 'Data_Excel — Sheet1_Jumlah_Desa', 'Data_Excel — Sheet1_Kepadatan': 'Data_Excel — Sheet1_Kepadatan', });
lyr_Centroids_3.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'Data_Excel — Sheet1_Jumlah_Penduduk', 'Data_Excel — Sheet1_Luas_KM2': 'Data_Excel — Sheet1_Luas_KM2', 'Data_Excel — Sheet1_Jumlah_Desa': 'Data_Excel — Sheet1_Jumlah_Desa', 'Data_Excel — Sheet1_Kepadatan': 'Data_Excel — Sheet1_Kepadatan', });
lyr_Buffered_0.set('fieldImages', {'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', 'Data_Excel — Sheet1_Jumlah_Penduduk': '', 'Data_Excel — Sheet1_Luas_KM2': '', 'Data_Excel — Sheet1_Jumlah_Desa': '', 'Data_Excel — Sheet1_Kepadatan': '', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_2.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'Range', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'Range', 'Data_Excel — Sheet1_Luas_KM2': 'Range', 'Data_Excel — Sheet1_Jumlah_Desa': 'Range', 'Data_Excel — Sheet1_Kepadatan': 'Range', });
lyr_Centroids_3.set('fieldImages', {'KDPPUM': '', 'NAMOBJ': '', 'REMARK': '', 'KDPBPS': '', 'FCODE': '', 'LUASWH': '', 'UUPP': '', 'SRS_ID': '', 'LCODE': '', 'METADATA': '', 'KDEBPS': '', 'KDEPUM': '', 'KDCBPS': '', 'KDCPUM': '', 'KDBBPS': '', 'KDBPUM': '', 'WADMKD': '', 'WIADKD': '', 'WADMKC': '', 'WIADKC': '', 'WADMKK': '', 'WIADKK': '', 'WADMPR': '', 'WIADPR': '', 'TIPADM': '', 'SHAPE_Leng': '', 'SHAPE_Area': '', 'Data_Excel — Sheet1_Jumlah_Penduduk': '', 'Data_Excel — Sheet1_Luas_KM2': '', 'Data_Excel — Sheet1_Jumlah_Desa': '', 'Data_Excel — Sheet1_Kepadatan': '', });
lyr_Buffered_0.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'no label', 'Data_Excel — Sheet1_Luas_KM2': 'no label', 'Data_Excel — Sheet1_Jumlah_Desa': 'no label', 'Data_Excel — Sheet1_Kepadatan': 'no label', });
lyr_ADMINISTRASIKECAMATAN_AR_50K_2.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'inline label - always visible', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'inline label - always visible', 'Data_Excel — Sheet1_Luas_KM2': 'no label', 'Data_Excel — Sheet1_Jumlah_Desa': 'inline label - always visible', 'Data_Excel — Sheet1_Kepadatan': 'inline label - always visible', });
lyr_Centroids_3.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'Data_Excel — Sheet1_Jumlah_Penduduk': 'no label', 'Data_Excel — Sheet1_Luas_KM2': 'no label', 'Data_Excel — Sheet1_Jumlah_Desa': 'no label', 'Data_Excel — Sheet1_Kepadatan': 'no label', });
lyr_Centroids_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});