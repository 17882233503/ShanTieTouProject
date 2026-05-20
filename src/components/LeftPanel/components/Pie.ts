import { init } from "echarts"

enum PieColor {
  UnderConstruct = "#11abff", // @ts-ignore
  Finish = "#FFFFFF", // @ts-ignore
  NotConstruct = "rgba(255, 255, 255, 0.58)"
}

const commonConfig = {
  backgroundColor: "rgba(0,0,0,0.3)", // "#2c768a"
  itemBorderColor: "rgba(0,0,0,0.1)"
}

export default class Chart {
  constructor() {
    this.chartA = init(document.getElementById(this.chartAId))
    this.chartB = init(document.getElementById(this.chartBId))
  }

  drawCharts(pageIndex: number) {
    if (typeof this.chartC == "undefined" && pageIndex == 1) {
      this.chartC = init(document.getElementById(this.chartCId))
    }

    if (pageIndex == 0) {
      this.initChartA()
      this.chartA.setOption(this.chartAOption)

      this.initChartB()

      this.chartB.setOption(this.chartBOption)
    } else {
      this.initChartC()
      this.chartC.setOption(this.chartCOption)
    }
  }

  dispose() {
    this.chartA?.dispose()
    this.chartB?.dispose()
    this.chartC?.dispose()
  }

  private chartAId: string = "maina"
  private chartAOption = {}
  private chartA = undefined

  private chartBId: string = "mainb"
  private chartBOption = {}
  private chartB = undefined

  private chartCId: string = "mainc"
  private chartCOption = {}
  private chartC = undefined

  private initChartA() {
    this.chartAOption = {
      backgroundColor: commonConfig.backgroundColor,
      title: {
        text: "工程总体进展情况",
        x: "center",
        y: "4",
        color: "#333333",
        textStyle: {
          fontSize: 14,
          color: "#FFFFFF"
        }
      },
      legend: {
        bottom: "0%",
        left: "0%",
        textStyle: {
          color: "#FFFFFF"
        }
      },
      color: [PieColor.Finish, PieColor.UnderConstruct, PieColor.NotConstruct],
      series: [
        {
          type: "pie",
          radius: [30, 70],
          top: "23%",
          left: "center",
          height: "60%",
          width: "100%",
          itemStyle: {
            borderRadius: 5,
            borderColor: commonConfig.itemBorderColor,
            borderWidth: 2
          },
          label: {
            alignTo: "edge",
            formatter: "{b} {c} 件 \n\n{d}%",
            minMargin: 5,
            edgeDistance: 10,
            lineHeight: 15,
            color: "#FFFFFF",
            rich: {
              time: {
                fontSize: 12,
                color: "#FFFFFF"
              }
            }
          },
          labelLine: {
            length: 15,
            length2: 0,
            maxSurfaceAngle: 80
          },
          labelLayout: (params) => {
            const isLeft = params.labelRect.x < this.chartA.getWidth() / 2
            const points = params.labelLinePoints as number[][]
            // Update the end point.
            points[2][0] = isLeft
              ? params.labelRect.x
              : params.labelRect.x + params.labelRect.width

            return {
              labelLinePoints: points
            }
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              fontWeight: "bold"
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(255, 255, 255, 0.5)"
            }
          },
          data: [
            {
              value: 115,
              name: "施工中"
            },
            {
              value: 742,
              name: "已完成"
            },
            {
              value: 204,
              name: "剩余工程"
            }
          ]
        }
      ]
    }
  }

  private initChartB() {
    this.chartBOption = {
      textStyle: {
        fontSize: "12",
        fontWeight: "bold"
      },
      grid: {
        left: "4%",
        right: "4%",
        top: "12%",
        bottom: "4%",
        containLabel: true
      },
      backgroundColor: commonConfig.backgroundColor,
      title: {
        text: "构件施工进展",
        x: "center",
        y: "4",
        color: "#FFFFFF",
        textStyle: {
          fontSize: 14,
          color: "#FFFFFF"
        }
      },
      tooltip: {
        trigger: "item",
        formatter: "{a} {b} <br/>{c} %",
        textStyle: {
          fontSize: 12
        }
      },
      xAxis: {
        axisLine: false,
        axisTip: false,
        splitLine: false,
        // x轴的字体样式
        axisLabel: {
          show: true,
          color: "#FFFFFF",
          fontSize: 12
        }
      },
      yAxis: {
        data: [
          "简支梁",
          "连续梁",
          "垫石支座",
          "墩帽",
          "墩身B",
          "墩身A",
          "承台",
          "桩基"
        ],
        axisLable: {
          show: true,
          textStyle: {
            color: "#FFFFFF",
            fontSize: 12
          }
        },
        //不显示坐标轴
        axisTick: {
          show: false
        },
        axisLine: {
          show: false,
          lineStyle: {
            fontSize: 12,
            color: "#FFFFFF"
          }
        },
        axisTip: false,
        splitLine: false
      },
      series: [
        {
          name: "各构件施工进展",
          type: "bar",
          /* 修改柱状图宽度 */
          barWidth: 15,
          data: [0.0, 10.4, 73.0, 91.3, 95.5, 72.2, 100, 100],
          itemStyle: {
            color: function (params) {
              let colorList = [
                "#48cda6",
                "#fd87fb",
                "#11abff",
                "#ffdf6f",
                "#4564fd",
                "#48cda6",
                "#fd87fb",
                "#11abff"
              ]
              return colorList[params.dataIndex]
            }
          },
          label: {
            show: true,
            color: "#FFFFFF",
            fontSize: 12,
            formatter: (dataItem) => {
              let str = dataItem.data
              if (dataItem.data == 0) {
                str = "      " + str
              }
              return str + " %"
            },
            offset: [0, 1]
          },
          emphasis: {
            label: {
              //鼠标放在圆环上显示的标签样式
              show: true
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(255, 255, 255, 0.5)"
            }
          }
        }
      ]
    }
  }
  private initChartC() {
    this.chartCOption = {
      grid: {
        left: "1%",
        right: "1%",
        top: "20%",
        bottom: "4%",
        containLabel: true
      },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          crossStyle: {
            color: "#FFFFFF"
          }
        }
      },
      title: {
        text: "各构件施工进展",
        x: "center",
        y: "4",
        color: "#FFFFFF",
        textStyle: {
          fontSize: 14,
          color: "#FFFFFF"
        }
      },
      backgroundColor: commonConfig.backgroundColor,
      legend: {
        data: ["计划进展", "实际进展"],
        top: "8%",
        right: "2%",
        textStyle: {
          fontSize: 12,
          color: "#FFFFFF"
        }
      },
      xAxis: [
        {
          type: "category",
          data: [
            "简支梁",
            "连续梁",
            "垫块",
            "支座",
            "垫石",
            "墩帽",
            "墩身",
            "承台",
            "桩基"
          ],
          axisLabel: {
            show: true,
            color: "#FFFFFF",
            fontSize: 12
          },
          axisLine: {
            show: false,
            lineStyle: {
              fontSize: 12,
              color: "#FFFFFF"
            }
          },
          axisPointer: {
            type: "shadow"
          }
        }
      ],
      yAxis: [
        {
          type: "value",
          name: "工程进展",
          min: 0,
          max: 100,
          interval: 20,
          axisLabel: {
            show: true,
            color: "#FFFFFF",
            fontSize: 12,
            formatter: "{value} %"
          },
          //不显示坐标轴
          axisTick: {
            show: false
          },
          axisLine: {
            show: false,
            lineStyle: {
              fontSize: 12,
              color: "#FFFFFF"
            }
          }
        },
        {
          type: "value",
          /*  name: "实际进展", */
          name: "",
          min: 0,
          max: 100,
          interval: 20,
          axisLabel: {
            formatter: "{value} %"
          },
          //不显示坐标轴
          axisTick: {
            show: false
          },
          axisLine: {
            show: false,
            lineStyle: {
              fontSize: 12,
              color: "#FFFFFF"
            }
          }
        }
      ],
      series: [
        {
          name: "计划进展",
          type: "bar",
          tooltip: {
            valueFormatter: function (value) {
              return value + " %"
            }
          },
          data: [21.0, 4.9, 7.0, 23.2, 25.6, 36.7, 35.6, 62.2, 32.6],
          itemStyle: {
            color: "#4564fd"
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(0, 0, 0,0.5)"
            }
          }
        },
        {
          name: "实际进展",
          type: "line",
          yAxisIndex: 1,
          tooltip: {
            valueFormatter: function (value) {
              return value + " %"
            }
          },
          data: [22.0, 14.9, 7.0, 20.2, 25.6, 39.7, 35.6, 69.2, 36.6],
          itemStyle: {
            color: "#fd87fb"
          },
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(0, 0, 0,0.5)"
            }
          }
        }
      ]
    }
  }
}
