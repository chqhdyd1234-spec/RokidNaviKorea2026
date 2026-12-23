
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Rokid Navi Korea is running!");
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Rokid 한국어 내비게이션 서버 정상 작동!"
  });
});

app.get("/api/search", async (req, res) => {
  const query = req.query.query;

  if (!query) {
    return res.status(400).json({
      success: false,
      message: "목적지를 입력해 주세요."
    });
  }

  const key = process.env.KAKAO_REST_API_KEY;

  if (!key) {
    return res.status(500).json({
      success: false,
      message: "카카오 API 키 설정을 확인해 주세요."
    });
  }

  try {
    const response = await fetch(
      "https://dapi.kakao.com/v2/local/search/keyword.json?query=" +
      encodeURIComponent(query),
      {
        headers: {
          Authorization: `KakaoAK ${key}`
        }
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        success: false,
        message: "카카오 검색 API 오류",
        details: data
      });
    }

    res.json({
      success: true,
      places: data.documents.map(place => ({
        name: place.place_name,
        address: place.address_name,
        roadAddress: place.road_address_name,
        latitude: place.y,
        longitude: place.x
      }))
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "검색 서버 오류"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Rokid Navi running on ${PORT}`);
});

