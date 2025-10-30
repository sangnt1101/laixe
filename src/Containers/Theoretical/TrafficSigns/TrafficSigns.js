import React, { useEffect, useState, PureComponent } from 'react'
import { View, FlatList, SafeAreaView, SectionList, PureCo } from 'react-native'
import HeaderScreen from '../../../Components/HeaderScreen'
import { OneTrafficSigns, LabelTrafficGroups } from './Components'
import DbService from '../../../Utils/DbService'
import i18n from '../../../Translations'
import { useTheme } from '../../../Theme'
import TrafficSignsStyle from './Style/TrafficSignsStyle'

const TrafficSigns = () => {
  const { NavigationTheme, Images } = useTheme()
  const { colors } = NavigationTheme
  const [db, setDb] = useState(null)
  const [dataTrafficSign, setDataTrafficSign] = useState([])
  const styles = TrafficSignsStyle({ colors })

  useEffect(() => {
    getDbConnect()
  }, [])

  useEffect(() => {
    if (db) {
      getTrafficSignsInDb()
    }
  }, [db])
  const getDbConnect = async () => {
    let db = await DbService.getDBConnection()
    setDb(db)
  }
  const getTrafficSignsInDb = async () => {
    const dataTrafficGroups = await DbService.getAllTrafficGroups(db)
    const dataTrafficSignInDb = await DbService.getAllTrafficSigns(db)
    const data = []
    for (let i = 0; i < dataTrafficGroups.length; i++) {
      const dataItem = []
      for (let j = 0; j < dataTrafficSignInDb.length; j++) {
        if (dataTrafficGroups[i].group_id == dataTrafficSignInDb[j].group_id) {
          dataItem.push(dataTrafficSignInDb[j])
        }
      }
      data.push({
        title: dataTrafficGroups[i].name,
        data: dataItem,
      })
    }
    setDataTrafficSign(data)
  }
  const StrikeThrough = () => {
    return <View style={styles.strikeThrough}></View>
  }
  return (
    <View style={{ flex: 1, backgroundColor: colors.opaleScent }}>
      <HeaderScreen
        isShowBack={true}
        textContent={i18n.t('trafficsigns.title')}
      />
      <SafeAreaView style={{ flex: 1, paddingBottom: 10 }}>
        <SectionList
          sections={dataTrafficSign}
          refreshing={false}
          ItemSeparatorComponent={StrikeThrough}
          stickySectionHeadersEnabled={true}
          renderItem={({ item }) => (
            <OneTrafficSigns
              nameImage={item.image_code}
              titleImage={item.name}
              content={item.content}
            />
          )}
          renderSectionHeader={({ section }) => (
            <LabelTrafficGroups title={section.title} />
          )}
          keyExtractor={(item, index) => index}
        />
      </SafeAreaView>
    </View>
  )
}

export default TrafficSigns
