var wms_layers = [];

var lyr_lycee_2022_georeftif_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'lycee_2022_georef.tif<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/lycee_2022_georeftif_0.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [541793.240792, 5450755.857027, 544052.580204, 5452549.290022]
        })
    });
var format_Marche_matinaletracks_1 = new ol.format.GeoJSON();
var features_Marche_matinaletracks_1 = format_Marche_matinaletracks_1.readFeatures(json_Marche_matinaletracks_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Marche_matinaletracks_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Marche_matinaletracks_1.addFeatures(features_Marche_matinaletracks_1);
var lyr_Marche_matinaletracks_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Marche_matinaletracks_1, 
                style: style_Marche_matinaletracks_1,
                popuplayertitle: 'Marche_matinale — tracks',
                interactive: true,
                title: '<img src="styles/legend/Marche_matinaletracks_1.png" /> Marche_matinale — tracks'
            });
var format_oiseaux_2 = new ol.format.GeoJSON();
var features_oiseaux_2 = format_oiseaux_2.readFeatures(json_oiseaux_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_oiseaux_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_oiseaux_2.addFeatures(features_oiseaux_2);
var lyr_oiseaux_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_oiseaux_2, 
                style: style_oiseaux_2,
                popuplayertitle: 'oiseaux',
                interactive: true,
                title: '<img src="styles/legend/oiseaux_2.png" /> oiseaux'
            });
var format_points_ecoute_3 = new ol.format.GeoJSON();
var features_points_ecoute_3 = format_points_ecoute_3.readFeatures(json_points_ecoute_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_points_ecoute_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_points_ecoute_3.addFeatures(features_points_ecoute_3);
var lyr_points_ecoute_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_points_ecoute_3, 
                style: style_points_ecoute_3,
                popuplayertitle: 'points_ecoute',
                interactive: true,
                title: '<img src="styles/legend/points_ecoute_3.png" /> points_ecoute'
            });

lyr_lycee_2022_georeftif_0.setVisible(true);lyr_Marche_matinaletracks_1.setVisible(true);lyr_oiseaux_2.setVisible(true);lyr_points_ecoute_3.setVisible(true);
var layersList = [lyr_lycee_2022_georeftif_0,lyr_Marche_matinaletracks_1,lyr_oiseaux_2,lyr_points_ecoute_3];
lyr_Marche_matinaletracks_1.set('fieldAliases', {'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', });
lyr_oiseaux_2.set('fieldAliases', {'nom_oiseau': 'nom_oiseau', 'nb': 'nb', 'typ_conta': 'typ_conta', });
lyr_points_ecoute_3.set('fieldAliases', {'numero': 'numero', });
lyr_Marche_matinaletracks_1.set('fieldImages', {'name': '', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'number': '', 'type': '', });
lyr_oiseaux_2.set('fieldImages', {'nom_oiseau': '', 'nb': '', 'typ_conta': '', });
lyr_points_ecoute_3.set('fieldImages', {'numero': '', });
lyr_Marche_matinaletracks_1.set('fieldLabels', {'name': 'no label', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', });
lyr_oiseaux_2.set('fieldLabels', {'nom_oiseau': 'inline label - always visible', 'nb': 'inline label - always visible', 'typ_conta': 'no label', });
lyr_points_ecoute_3.set('fieldLabels', {'numero': 'no label', });
lyr_points_ecoute_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});