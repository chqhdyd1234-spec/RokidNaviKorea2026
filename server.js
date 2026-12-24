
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

// 기존 장소 검색 기능 유지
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
    console.error("검색 오류:", error);

    res.status(500).json({
      success: false,
      message: "검색 서버 오류"
    });
  }
});

// 독립형 자동차 / 도보 경로 계산
app.post("/api/route", async (req, res) => {
  const {
    startLatitude,
    startLongitude,
    endLatitude,
    endLongitude,
    mode
  } = req.body;

  const coordinates = [
    startLatitude,
    startLongitude,
    endLatitude,
    endLongitude
  ];

  if (
    coordinates.some(value =>
      typeof value !== "number" || !Number.isFinite(value)
    ) ||
    startLatitude < -90 || startLatitude > 90 ||
    endLatitude < -90 || endLatitude > 90 ||
    startLongitude < -180 || startLongitude > 180 ||
    endLongitude < -180 || endLongitude > 180
  ) {
    return res.status(400).json({
      success: false,
      message: "출발지 또는 목적지 좌표가 올바르지 않습니다."
    });
  }

  if (!["car", "walk"].includes(mode)) {
    return res.status(400).json({
      success: false,
      message: "이동 방식은 car 또는 walk만 가능합니다."
    });
  }

  const costing = mode === "car" ? "auto" : "pedestrian";

  const routeRequest = {
    locations: [
      {
        lat: startLatitude,
        lon: startLongitude
      },
      {
        lat: endLatitude,
        lon: endLongitude
      }
    ],
    costing,
    units: "kilometers",
    language: "en-US"
  };

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);

    let response;

    try {
      const url =
        "https://valhalla1.openstreetmap.de/route?json=" +
        encodeURIComponent(JSON.stringify(routeRequest));

      response = await fetch(url, {
        method: "GET",
        headers: {
          "X-Client-Id": "rokid-navikorea"
        },
        signal: controller.signal
      });

    } finally {
      clearTimeout(timeout);
    }

    const data = await response.json();

    if (!response.ok || data.error) {
      console.error("경로 API 오류:", data);

      return res.status(502).json({
        success: false,
        message: "경로 계산 서버에서 오류가 발생했습니다."
      });
    }

    if (!data.trip || !data.trip.legs) {
      return res.status(502).json({
        success: false,
        message: "경로 정보를 받지 못했습니다."
      });
    }

    res.json({
      success: true,
      mode,
      trip: data.trip
    });

  } catch (error) {
    console.error("경로 계산 오류:", error);

    res.status(502).json({
      success: false,
      message: "경로 계산에 실패했습니다. 잠시 후 다시 시도해 주세요."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Rokid Navi running on ${PORT}`);
});
