import { Composition, Folder } from "remotion";
import { DURACION_W5103, W5103 } from "./videos/W51-03";
import { EXTRA_W5105, W5105 } from "./videos/W51-05";
import { InteresCompuesto } from "./InteresCompuesto";
import { EJHerencia, EXTRA_EJHERENCIA } from "./videos/EJ-herencia";
import { W0102, EXTRA_W0102 } from "./videos/W01-02";
import { W0103, EXTRA_W0103 } from "./videos/W01-03";
import { W0104, EXTRA_W0104 } from "./videos/W01-04";
import { W0105, EXTRA_W0105 } from "./videos/W01-05";
import { EJPuerta, EXTRA_EJPUERTA } from "./videos/EJ-puerta";
import { EJ3d } from "./videos/EJ-3d";
import { DURACION_EJREMOCN, EJRemocn } from "./videos/EJ-remocn";
import { DURACION_EJALAIN, EJAlain } from "./videos/EJ-alain";
import { W4702 } from "./videos/W47-02";
import { W4703 } from "./videos/W47-03";
import { W4704 } from "./videos/W47-04";
import { EXTRA_W4702, W4702v2 } from "./videos/W47-02-v2";
import { EJColchon, EXTRA_EJCOLCHON } from "./videos/EJ-colchon";
import { EXTRA_W4703, W4703v2 } from "./videos/W47-03-v2";
import { EXTRA_W4704, W4704v2 } from "./videos/W47-04-v2";
import { EXTRA_W4701, W4701v2 } from "./videos/W47-01-v2";
import { EXTRA_W4801, W4801 } from "./videos/W48-01";
import { EXTRA_W4802, W4802 } from "./videos/W48-02";
import { EXTRA_W4803, W4803 } from "./videos/W48-03";
import { EXTRA_W4804, W4804 } from "./videos/W48-04";
import { EXTRA_W4805, W4805 } from "./videos/W48-05";
import { EXTRA_W4901, W4901 } from "./videos/W49-01";
import { EXTRA_W4903, W4903 } from "./videos/W49-03";
import { EXTRA_W4906, W4906 } from "./videos/W49-06";
import { EXTRA_W4902, W4902 } from "./videos/W49-02";
import { EXTRA_W4904, W4904 } from "./videos/W49-04";
import { EXTRA_W4801v2, W4801v2 } from "./videos/W48-01-v2";
import { EXTRA_W4907, W4907 } from "./videos/W49-07";
import { EXTRA_W4908, W4908 } from "./videos/W49-08";
import { EXTRA_W4909, W4909 } from "./videos/W49-09";
import { EXTRA_W4917, W4917 } from "./videos/W49-17";
import { LAMINAS_W4911, W4911 } from "./videos/W49-11";
import { PERFIL } from "./videos/PERFIL";
import { EXTRA_W4913, W4913 } from "./videos/W49-13";
import { EXTRA_W4915, W4915 } from "./videos/W49-15";
import { EXTRA_W4914, W4914 } from "./videos/W49-14";
import { EXTRA_W4912, W4912 } from "./videos/W49-12";
import { EXTRA_W4916, W4916 } from "./videos/W49-16";
import { EXTRA_W4919, W4919 } from "./videos/W49-19";
import { EXTRA_W4920, W4920 } from "./videos/W49-20";
import { EXTRA_W4921, W4921 } from "./videos/W49-21";
import { EXTRA_W4922, W4922 } from "./videos/W49-22";
import { EXTRA_W4923, W4923 } from "./videos/W49-23";
import { EXTRA_W4925, W4925 } from "./videos/W49-25";
import { EXTRA_W4926, W4926 } from "./videos/W49-26";
import { EXTRA_W4927, W4927 } from "./videos/W49-27";
import { EXTRA_W4928, W4928 } from "./videos/W49-28";
import { EXTRA_W4929, W4929 } from "./videos/W49-29";
import { EXTRA_W4932, W4932 } from "./videos/W49-32";
import { EXTRA_W4930, W4930 } from "./videos/W49-30";
import { EXTRA_W5001, W5001 } from "./videos/W50-01";
import { EXTRA_W5007, W5007 } from "./videos/W50-07";
import { EXTRA_W5008, W5008 } from "./videos/W50-08";
import { EXTRA_W5010, W5010 } from "./videos/W50-10";
import { EXTRA_W5011, W5011 } from "./videos/W50-11";
import { EXTRA_W5009, W5009 } from "./videos/W50-09";
import { EXTRA_W5002, W5002 } from "./videos/W50-02";
import { EXTRA_W5006, W5006 } from "./videos/W50-06";
import { EXTRA_W5013, W5013 } from "./videos/W50-13";
import { EXTRA_W5016, W5016 } from "./videos/W50-16";
import { EXTRA_W5014, W5014 } from "./videos/W50-14";
import { EXTRA_W5018, W5018 } from "./videos/W50-18";
import { EXTRA_W5015, W5015 } from "./videos/W50-15";
import { EXTRA_W5019, W5019 } from "./videos/W50-19";
import { EXTRA_W5003, W5003 } from "./videos/W50-03";
import { EXTRA_W5005, W5005 } from "./videos/W50-05";
import { EXTRA_W4933, W4933 } from "./videos/W49-33";
import { EXTRA_W4934, W4934 } from "./videos/W49-34";
import { EXTRA_W4935, W4935 } from "./videos/W49-35";
import { EXTRA_W5104, W5104 } from "./videos/W51-04";
import { EXTRA_W5020, W5020 } from "./videos/W50-20";
import { EXTRA_W5113, W5113 } from "./videos/W51-13";
import { EXTRA_W5209, W5209 } from "./videos/W52-09";
import { EXTRA_W5216, W5216 } from "./videos/W52-16";
import { EXTRA_W5208, W5208 } from "./videos/W52-08";
import { EXTRA_W5207, W5207 } from "./videos/W52-07";
import { EXTRA_W5211, W5211 } from "./videos/W52-11";
import { DURACION_W5210, W5210 } from "./videos/W52-10";
import { EXTRA_W5021, W5021 } from "./videos/W50-21";
import { EXTRA_W5022, W5022 } from "./videos/W50-22";
import { EXTRA_W5107, W5107 } from "./videos/W51-07";
import { EXTRA_W5108, W5108 } from "./videos/W51-08";
import { EXTRA_W5114, W5114 } from "./videos/W51-14";
import { EXTRA_W5110, W5110 } from "./videos/W51-10";
import { EXTRA_W5111, W5111 } from "./videos/W51-11";
import { EXTRA_W5109, W5109 } from "./videos/W51-09";
import { EXTRA_W5202, W5202 } from "./videos/W52-02";
import { EXTRA_W5115, W5115 } from "./videos/W51-15";
import { EXTRA_W5205, W5205 } from "./videos/W52-05";
import { EXTRA_W5203, W5203 } from "./videos/W52-03";
import { EXTRA_W5201, W5201 } from "./videos/W52-01";
import { EXTRA_W5213, W5213 } from "./videos/W52-13";
import { EXTRA_W5215, W5215 } from "./videos/W52-15";
import { EXTRA_W5214, W5214 } from "./videos/W52-14";
import { EXTRA_W5302, W5302 } from "./videos/W53-02";
import { EXTRA_W5301, W5301 } from "./videos/W53-01";
import { EXTRA_W5307, W5307 } from "./videos/W53-07";
import { EXTRA_W5308, W5308 } from "./videos/W53-08";
import { EXTRA_W5310, W5310 } from "./videos/W53-10";
import { EXTRA_W5314, W5314 } from "./videos/W53-14";
import { EXTRA_W5313, W5313 } from "./videos/W53-13";
import { EXTRA_W5309, W5309 } from "./videos/W53-09";
import { EXTRA_W5311, W5311 } from "./videos/W53-11";
import { EXTRA_W5206, W5206 } from "./videos/W52-06";
import { EXTRA_W5303, W5303 } from "./videos/W53-03";
import { EXTRA_W5304, W5304 } from "./videos/W53-04";
import { EXTRA_W5305, W5305 } from "./videos/W53-05";
import { EXTRA_W5204, W5204 } from "./videos/W52-04";
import { EXTRA_W5023, W5023 } from "./videos/W50-23";
import { EXTRA_W5101, W5101 } from "./videos/W51-01";
import { EXTRA_W5102, W5102 } from "./videos/W51-02";
import { metadataConVoz } from "./kit";

// 3+7+7+4+5 s a 30 fps = 780 frames, menos 4 transiciones de 12 = 732
export const RemotionRoot: React.FC = () => {
  return (
    <Folder name="Reels">
      <Composition
        id="InteresCompuesto"
        component={InteresCompuesto}
        durationInFrames={732}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition id="W47-02" component={W4702} durationInFrames={960} fps={30} width={1080} height={1920} />
      <Composition id="W47-03" component={W4703} durationInFrames={900} fps={30} width={1080} height={1920} />
      <Composition id="W47-04" component={W4704} durationInFrames={990} fps={30} width={1080} height={1920} />
      {/* Kit v2: la duración sale de la voz (public/voz/<ID>/voz.json) */}
      <Composition
        id="W47-02-v2"
        component={W4702v2}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W47-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4702)}
      />
      {/* Ejemplo del método «imágenes generadas + kit» (videos/KIT.md, «Imágenes generadas») */}
      <Composition
        id="EJ-colchon"
        component={EJColchon}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "EJ-colchon", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_EJCOLCHON)}
      />
      <Composition
        id="W47-01-v2"
        component={W4701v2}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W47-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4701)}
      />
      <Composition
        id="W47-03-v2"
        component={W4703v2}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W47-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4703)}
      />
      <Composition
        id="W47-04-v2"
        component={W4704v2}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W47-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4704)}
      />
      <Composition
        id="W48-01"
        component={W4801}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4801)}
      />
      <Composition
        id="W48-01-v2"
        component={W4801v2}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-01-v2", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4801v2)}
      />
      <Composition
        id="W48-02"
        component={W4802}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4802)}
      />
      <Composition
        id="W48-03"
        component={W4803}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4803)}
      />
      <Composition
        id="W48-04"
        component={W4804}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4804)}
      />
      <Composition
        id="W48-05"
        component={W4805}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W48-05", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4805)}
      />
      <Composition
        id="W49-01"
        component={W4901}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4901)}
      />
      <Composition
        id="W49-03"
        component={W4903}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4903)}
      />
      <Composition
        id="W49-06"
        component={W4906}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-06", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4906)}
      />
      <Composition
        id="W49-02"
        component={W4902}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4902)}
      />
      <Composition
        id="W49-04"
        component={W4904}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4904)}
      />
      <Composition
        id="W49-07"
        component={W4907}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-07", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4907)}
      />
      <Composition
        id="W49-08"
        component={W4908}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-08", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4908)}
      />
      <Composition
        id="W49-09"
        component={W4909}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-09", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4909)}
      />
      <Composition
        id="W49-19"
        component={W4919}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-19", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4919)}
      />
      <Composition
        id="W49-20"
        component={W4920}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-20", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4920)}
      />
      <Composition
        id="W49-21"
        component={W4921}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-21", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4921)}
      />
      <Composition
        id="W49-22"
        component={W4922}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-22", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4922)}
      />
      <Composition
        id="W49-23"
        component={W4923}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-23", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4923)}
      />
      <Composition
        id="W49-17"
        component={W4917}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-17", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4917)}
      />
      <Composition
        id="W49-13"
        component={W4913}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-13", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4913)}
      />
      <Composition
        id="W49-15"
        component={W4915}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-15", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4915)}
      />
      <Composition
        id="W49-14"
        component={W4914}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-14", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4914)}
      />
      <Composition
        id="W49-12"
        component={W4912}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-12", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4912)}
      />
      <Composition
        id="W49-16"
        component={W4916}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-16", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4916)}
      />
      <Composition
        id="W49-25"
        component={W4925}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-25", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4925)}
      />
      <Composition
        id="W49-26"
        component={W4926}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-26", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4926)}
      />
      <Composition
        id="W49-27"
        component={W4927}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-27", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4927)}
      />
      <Composition
        id="W49-28"
        component={W4928}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-28", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4928)}
      />
      <Composition
        id="W49-29"
        component={W4929}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-29", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4929)}
      />
      <Composition
        id="W49-32"
        component={W4932}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-32", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4932)}
      />
      <Composition
        id="W49-30"
        component={W4930}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-30", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4930)}
      />
      <Composition
        id="W49-33"
        component={W4933}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-33", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4933)}
      />
      <Composition
        id="W49-34"
        component={W4934}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-34", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4934)}
      />
      <Composition
        id="W49-35"
        component={W4935}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W49-35", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W4935)}
      />
      <Composition
        id="W50-09"
        component={W5009}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-09", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5009)}
      />
      <Composition
        id="W50-11"
        component={W5011}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-11", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5011)}
      />
      <Composition
        id="W50-10"
        component={W5010}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-10", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5010)}
      />
      <Composition
        id="W50-08"
        component={W5008}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-08", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5008)}
      />
      <Composition
        id="W50-07"
        component={W5007}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-07", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5007)}
      />
      <Composition
        id="W50-01"
        component={W5001}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5001)}
      />
      <Composition
        id="W50-02"
        component={W5002}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5002)}
      />
      <Composition
        id="W50-06"
        component={W5006}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-06", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5006)}
      />
      <Composition
        id="W50-13"
        component={W5013}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-13", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5013)}
      />
      <Composition
        id="W50-16"
        component={W5016}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-16", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5016)}
      />
      <Composition
        id="W50-14"
        component={W5014}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-14", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5014)}
      />
      <Composition
        id="W50-18"
        component={W5018}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-18", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5018)}
      />
      <Composition
        id="W50-15"
        component={W5015}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-15", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5015)}
      />
      <Composition
        id="W50-19"
        component={W5019}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-19", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5019)}
      />
      <Composition
        id="W50-03"
        component={W5003}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5003)}
      />
      <Composition
        id="W50-05"
        component={W5005}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-05", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5005)}
      />
      <Composition id="W49-11" component={W4911} durationInFrames={LAMINAS_W4911} fps={30} width={1080} height={1350} />
      {/* Perfil de Instagram: carruseles fijados, historias y portadas de destacadas (una lámina por fotograma) */}
      {PERFIL.map((p) => (
        <Composition key={p.id} id={p.id} component={p.c} durationInFrames={p.n} fps={30} width={1080} height={p.h} />
      ))}
      <Composition id="EJ-3d" component={EJ3d} durationInFrames={180} fps={30} width={1080} height={1920} />
      <Composition id="EJ-alain" component={EJAlain} durationInFrames={DURACION_EJALAIN} fps={30} width={1080} height={1920} />
      <Composition id="EJ-remocn" component={EJRemocn} durationInFrames={DURACION_EJREMOCN} fps={30} width={1080} height={1920} />
      <Composition
        id="W52-03"
        component={W5203}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5203)}
      />
      <Composition
        id="W52-05"
        component={W5205}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-05", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5205)}
      />
      <Composition
        id="W52-01"
        component={W5201}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5201)}
      />
      <Composition
        id="W53-05"
        component={W5305}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-05", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5305)}
      />
      <Composition
        id="W53-04"
        component={W5304}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5304)}
      />
      <Composition
        id="W53-03"
        component={W5303}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-03", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5303)}
      />
      <Composition
        id="W52-06"
        component={W5206}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-06", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5206)}
      />
      <Composition
        id="W53-11"
        component={W5311}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-11", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5311)}
      />
      <Composition
        id="W53-09"
        component={W5309}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-09", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5309)}
      />
      <Composition
        id="W53-13"
        component={W5313}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-13", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5313)}
      />
      <Composition
        id="W53-14"
        component={W5314}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-14", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5314)}
      />
      <Composition
        id="W53-10"
        component={W5310}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-10", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5310)}
      />
      <Composition
        id="W53-08"
        component={W5308}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-08", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5308)}
      />
      <Composition
        id="W53-07"
        component={W5307}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-07", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5307)}
      />
      <Composition
        id="W53-01"
        component={W5301}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5301)}
      />
      <Composition
        id="W53-02"
        component={W5302}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W53-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5302)}
      />
      <Composition
        id="W52-14"
        component={W5214}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-14", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5214)}
      />
      <Composition
        id="W52-15"
        component={W5215}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-15", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5215)}
      />
      <Composition
        id="W52-13"
        component={W5213}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-13", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5213)}
      />
      <Composition
        id="W52-04"
        component={W5204}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5204)}
      />
      <Composition
        id="W51-15"
        component={W5115}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-15", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5115)}
      />
      <Composition
        id="W52-02"
        component={W5202}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5202)}
      />
      <Composition
        id="W51-09"
        component={W5109}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-09", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5109)}
      />
      <Composition
        id="W51-11"
        component={W5111}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-11", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5111)}
      />
      <Composition
        id="W51-10"
        component={W5110}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-10", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5110)}
      />
      <Composition
        id="W51-14"
        component={W5114}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-14", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5114)}
      />
      <Composition
        id="W51-08"
        component={W5108}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-08", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5108)}
      />
      <Composition
        id="W51-07"
        component={W5107}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-07", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5107)}
      />
      <Composition
        id="W50-22"
        component={W5022}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-22", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5022)}
      />
      <Composition
        id="W50-23"
        component={W5023}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-23", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5023)}
      />
      <Composition
        id="W51-13"
        component={W5113}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-13", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5113)}
      />
      <Composition
        id="W52-16"
        component={W5216}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-16", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5216)}
      />
      <Composition
        id="W52-09"
        component={W5209}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-09", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5209)}
      />
      <Composition
        id="W52-11"
        component={W5211}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-11", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5211)}
      />
      <Composition
        id="W52-07"
        component={W5207}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-07", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5207)}
      />
      <Composition
        id="W52-08"
        component={W5208}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W52-08", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5208)}
      />
      <Composition
        id="W50-20"
        component={W5020}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-20", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5020)}
      />
      <Composition
        id="W50-21"
        component={W5021}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W50-21", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5021)}
      />
      <Composition
        id="W51-04"
        component={W5104}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-04", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5104)}
      />
      <Composition
        id="W51-01"
        component={W5101}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-01", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5101)}
      />
      <Composition
        id="W51-02"
        component={W5102}
        durationInFrames={600}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ videoId: "W51-02", voz: null }}
        calculateMetadata={metadataConVoz(EXTRA_W5102)}
      />
      <Composition id="W51-03" component={W5103} durationInFrames={DURACION_W5103} fps={30} width={1080} height={1920} />
      <Composition id="W52-10" component={W5210} durationInFrames={DURACION_W5210} fps={30} width={1080} height={1920} />
      <Composition id="W51-05" component={W5105} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "W51-05", voz: null }} calculateMetadata={metadataConVoz(EXTRA_W5105)} />
      <Composition id="EJ-puerta" component={EJPuerta} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "EJ-puerta", voz: null }} calculateMetadata={metadataConVoz(EXTRA_EJPUERTA)} />
      <Composition id="EJ-herencia" component={EJHerencia} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "EJ-herencia", voz: null, parte: "todo" as const }} calculateMetadata={metadataConVoz(EXTRA_EJHERENCIA)} />
      <Composition id="EJ-herencia-foto" component={EJHerencia} durationInFrames={600} fps={30} width={1440} height={1080} defaultProps={{ videoId: "EJ-herencia", voz: null, posado: true }} calculateMetadata={metadataConVoz(EXTRA_EJHERENCIA)} />
      <Composition id="W01-02" component={W0102} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "W01-02", voz: null, parte: "todo" as const }} calculateMetadata={metadataConVoz(EXTRA_W0102)} />
      <Composition id="W01-03" component={W0103} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "W01-03", voz: null, parte: "todo" as const }} calculateMetadata={metadataConVoz(EXTRA_W0103)} />
      <Composition id="W01-04" component={W0104} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "W01-04", voz: null, parte: "todo" as const }} calculateMetadata={metadataConVoz(EXTRA_W0104)} />
      <Composition id="W01-05" component={W0105} durationInFrames={600} fps={30} width={1080} height={1920} defaultProps={{ videoId: "W01-05", voz: null, parte: "todo" as const }} calculateMetadata={metadataConVoz(EXTRA_W0105)} />
    </Folder>
  );
};
