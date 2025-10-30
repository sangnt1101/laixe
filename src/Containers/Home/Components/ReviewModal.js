import { useTheme } from '@/Theme'
import React, { useState } from 'react'
import {
  Modal,
  View,
  TouchableOpacity,
  Text,
  TextInput,
  FlatList,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native'
import i18n from '@/Translations'
import ReviewModalStyle from '../Styles/ReviewModalStyle'
import StarRating from 'react-native-star-rating'
import { fnAlert } from '@/Utils/common-utils'

const ReviewModal = (props) => {
  const { Fonts, Layout, NavigationTheme } = useTheme()
  const { colors } = NavigationTheme
  const styles = ReviewModalStyle({
    Fonts,
    Layout,
    colors,
  })
  const { modalDisplay, callbackClosedModal } = props
  const [starCount, setStarCount] = useState(4)
  const [comment, setComment] = useState('Rất hài lòng')
  const [indexDefaultText, setInndexDefaultText] = useState(1)
  const [showInputComment, setShowInputComment] = useState(false)

  const handleClosed = () => {
    if (comment.trim().length < 10 && showInputComment) {
      fnAlert(i18n.t('home.check_review_lenght'))
      return
    }

    let review = { star: starCount, comment: comment }
    // console.log(review)
    callbackClosedModal(review)
    setComment('')
    setStarCount(4)
  }
  const getColor = (index) => {
    return index === indexDefaultText ? colors.lightGreen : colors.white
  }

  const dataItem = [
    {
      index: 0,
      title: 'Rất hài lòng',
    },
    {
      index: 1,
      title: 'Hài lòng',
    },
    {
      index: 2,
      title: 'Bình thường',
    },
    {
      index: 3,
      title: 'Không hài lòng',
    },
    {
      index: 4,
      title: 'Rất tệ',
    },
    {
      index: 5,
      title: 'Đánh giá khác',
    },
  ]

  const DefaultTextReview = (item) => {
    return (
      <View>
        <TouchableOpacity
          style={[
            styles.buttonDefaultRevireText,
            { backgroundColor: getColor(item.index) },
          ]}
          onPress={() => {
            setInndexDefaultText(item.index)
            if (item.index === 5) {
              setShowInputComment(true)
              setComment('')
            } else {
              setShowInputComment(false)
              setComment(item.title)
              setStarCount(5 - item.index)
            }
          }}
        >
          <Text
            style={[
              styles.commentTxt,
              { paddingBottom: 0, color: colors.black },
            ]}
          >
            {item.title}
          </Text>
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <Modal animationType="fade" transparent={true} visible={modalDisplay}>
      <TouchableWithoutFeedback
        onPress={() => {
          Keyboard.dismiss()
        }}
      >
        <View style={styles.container}>
          <View style={styles.modalView}>
            <Text style={styles.title}>{i18n.t('home.review_title')}</Text>

            <View style={styles.contentView}>
              <View>
                <StarRating
                  starStyle={styles.starView}
                  disabled={false}
                  maxStars={5}
                  rating={starCount}
                  fullStarColor={colors.orange}
                  selectedStar={(rating) => {
                    setStarCount(rating)
                  }}
                />
              </View>
              <FlatList
                data={dataItem}
                keyExtractor={(item, index) => index.toString()}
                horizontal={false}
                bounces={false}
                numColumns={2}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => DefaultTextReview(item)}
              ></FlatList>
              {showInputComment && (
                <TextInput
                  editable
                  multiline={true}
                  numberOfLines={4}
                  placeholder={i18n.t('home.review_input')}
                  style={styles.input}
                  onChangeText={(txt) => {
                    setComment(txt)
                  }}
                  value={comment}
                />
              )}
            </View>
            <TouchableOpacity
              style={styles.bottomView}
              onPress={() => {
                handleClosed()
              }}
            >
              <Text style={styles.bottomText}>
                {i18n.t('home.send_review')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}
export default ReviewModal
