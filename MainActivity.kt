package com.example.rokidnavikorea

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.graphics.Typeface
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.LinearLayout
import android.widget.TextView

class MainActivity : Activity() {
    private lateinit var instruction: TextView
    private lateinit var distance: TextView
    private lateinit var nextStep: TextView
    private var demoIndex = 0

    private data class DemoStep(val meters: String, val title: String, val next: String, val arrow: String)
    private val steps = listOf(
        DemoStep("300m", "우회전하세요", "다음 안내 · 1.2km 앞 좌회전", "↱"),
        DemoStep("500m", "좌회전하세요", "다음 안내 · 800m 앞 직진", "↰"),
        DemoStep("1.0km", "직진하세요", "다음 안내 · 1.0km 앞 유턴", "↑"),
        DemoStep("200m", "유턴하세요", "다음 안내 · 목적지 도착", "↶")
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(8, 13, 18)
        window.navigationBarColor = Color.rgb(8, 13, 18)
        buildScreen()
        renderStep()
    }

    private fun buildScreen() {
        val bg = Color.rgb(8, 13, 18)
        val white = Color.WHITE
        val muted = Color.rgb(165, 181, 195)
        val cyan = Color.rgb(53, 217, 255)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            gravity = Gravity.CENTER_HORIZONTAL
            setPadding(28, 24, 28, 24)
            setBackgroundColor(bg)
        }

        val brand = TextView(this).apply {
            text = "ROKID NAVI KOREA  ·  DEMO"
            textSize = 13f
            setTextColor(muted)
            letterSpacing = 0.12f
            gravity = Gravity.CENTER
        }
        root.addView(brand, matchWrap())

        val status = TextView(this).apply {
            text = "스마트폰 프로토타입 · 경로 데이터 미연결"
            textSize = 12f
            setTextColor(Color.rgb(255, 205, 90))
            gravity = Gravity.CENTER
            setPadding(0, 16, 0, 16)
        }
        root.addView(status, matchWrap())

        distance = TextView(this).apply {
            textSize = 42f
            setTextColor(white)
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        root.addView(distance, matchWrap())

        instruction = TextView(this).apply {
            textSize = 27f
            setTextColor(white)
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            gravity = Gravity.CENTER
            setPadding(0, 4, 0, 4)
        }
        root.addView(instruction, matchWrap())

        val arrow = TextView(this).apply {
            tag = "arrow"
            textSize = 82f
            setTextColor(cyan)
            typeface = Typeface.create("sans-serif", Typeface.BOLD)
            gravity = Gravity.CENTER
        }
        root.addView(arrow, matchWrap())

        nextStep = TextView(this).apply {
            textSize = 15f
            setTextColor(muted)
            gravity = Gravity.CENTER
            setPadding(0, 14, 0, 20)
        }
        root.addView(nextStep, matchWrap())

        val button = Button(this).apply {
            text = "다음 안내 미리보기"
            setOnClickListener {
                demoIndex = (demoIndex + 1) % steps.size
                renderStep()
            }
        }
        root.addView(button, LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT,
            LinearLayout.LayoutParams.WRAP_CONTENT
        ))

        val note = TextView(this).apply {
            text = "현재는 화면 시제품입니다. 실제 길찾기·GPS·Rokid 글래스 전송은 아직 연결되지 않았습니다."
            textSize = 12f
            setTextColor(muted)
            gravity = Gravity.CENTER
            setPadding(0, 18, 0, 0)
        }
        root.addView(note, matchWrap())
        setContentView(root)
    }

    private fun renderStep() {
        val step = steps[demoIndex]
        distance.text = step.meters
        instruction.text = step.title
        nextStep.text = step.next
        val arrow = findArrowView()
        arrow?.text = step.arrow
    }

    private fun findArrowView(): TextView? {
        val root = window.decorView.findViewWithTag("arrow")
        return root as? TextView
    }

    private fun matchWrap() = LinearLayout.LayoutParams(
        LinearLayout.LayoutParams.MATCH_PARENT,
        LinearLayout.LayoutParams.WRAP_CONTENT
    )
}
