var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_aksesibilitas_univunion_1 = new ol.format.GeoJSON();
var features_aksesibilitas_univunion_1 = format_aksesibilitas_univunion_1.readFeatures(json_aksesibilitas_univunion_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_aksesibilitas_univunion_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_aksesibilitas_univunion_1.addFeatures(features_aksesibilitas_univunion_1);
var lyr_aksesibilitas_univunion_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_aksesibilitas_univunion_1, 
                style: style_aksesibilitas_univunion_1,
                popuplayertitle: 'aksesibilitas_univ — union',
                interactive: true,
    title: 'aksesibilitas_univ — union<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_0.png" /> 1,2km (15 menit)<br />\
    <img src="styles/legend/aksesibilitas_univunion_1_1.png" /> 2,4km (30 menit)<br />' });
var format_PTNdiSurabayaRafa_2 = new ol.format.GeoJSON();
var features_PTNdiSurabayaRafa_2 = format_PTNdiSurabayaRafa_2.readFeatures(json_PTNdiSurabayaRafa_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PTNdiSurabayaRafa_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PTNdiSurabayaRafa_2.addFeatures(features_PTNdiSurabayaRafa_2);
var lyr_PTNdiSurabayaRafa_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PTNdiSurabayaRafa_2, 
                style: style_PTNdiSurabayaRafa_2,
                popuplayertitle: 'PTN di Surabaya Rafa',
                interactive: true,
    title: 'PTN di Surabaya Rafa<br />\
    <img src="styles/legend/PTNdiSurabayaRafa_2_0.png" /> ITS<br />\
    <img src="styles/legend/PTNdiSurabayaRafa_2_1.png" /> UIN Sunan Ampel<br />\
    <img src="styles/legend/PTNdiSurabayaRafa_2_2.png" /> UNAIR<br />\
    <img src="styles/legend/PTNdiSurabayaRafa_2_3.png" /> UNESA<br />\
    <img src="styles/legend/PTNdiSurabayaRafa_2_4.png" /> UPNV Jatim<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_aksesibilitas_univunion_1.setVisible(true);lyr_PTNdiSurabayaRafa_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_aksesibilitas_univunion_1,lyr_PTNdiSurabayaRafa_2];
lyr_aksesibilitas_univunion_1.set('fieldAliases', {'fid': 'fid', 'Access': 'Access', });
lyr_PTNdiSurabayaRafa_2.set('fieldAliases', {'fid': 'fid', 'Nama': 'Nama', 'Kampus': 'Kampus', 'Rangking QS': 'Rangking QS', 'Tahun Berdiri': 'Tahun Berdiri', 'Fakultas': 'Fakultas', 'foto': 'foto', });
lyr_aksesibilitas_univunion_1.set('fieldImages', {'fid': 'TextEdit', 'Access': 'TextEdit', });
lyr_PTNdiSurabayaRafa_2.set('fieldImages', {'fid': 'TextEdit', 'Nama': 'TextEdit', 'Kampus': 'TextEdit', 'Rangking QS': 'TextEdit', 'Tahun Berdiri': 'TextEdit', 'Fakultas': 'TextEdit', 'foto': 'ExternalResource', });
lyr_aksesibilitas_univunion_1.set('fieldLabels', {'fid': 'hidden field', 'Access': 'inline label - always visible', });
lyr_PTNdiSurabayaRafa_2.set('fieldLabels', {'fid': 'no label', 'Nama': 'hidden field', 'Kampus': 'inline label - always visible', 'Rangking QS': 'inline label - always visible', 'Tahun Berdiri': 'inline label - always visible', 'Fakultas': 'header label - always visible', 'foto': 'no label', });
lyr_PTNdiSurabayaRafa_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});