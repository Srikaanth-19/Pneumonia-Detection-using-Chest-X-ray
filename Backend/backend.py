import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
import keras
from keras.models import Sequential, load_model
from keras.layers import Dense, Conv2D , MaxPool2D , Flatten , Dropout , BatchNormalization
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from sklearn.metrics import classification_report, confusion_matrix
from keras.callbacks import ReduceLROnPlateau
import cv2

# -------------------------------
# Load & preprocess data
# -------------------------------
labels = ['PNEUMONIA', 'NORMAL']
img_size = 150

def get_data(data_dir):
    X, y = [], []
    for label in labels: 
        path = os.path.join(data_dir, label)
        class_num = labels.index(label)
        for img in os.listdir(path):
            try:
                img_arr = cv2.imread(os.path.join(path, img), cv2.IMREAD_GRAYSCALE)
                resized_arr = cv2.resize(img_arr, (img_size, img_size))
                X.append(resized_arr)
                y.append(class_num)
            except Exception as e:
                print("Error loading image:", e)
    X = np.array(X).reshape(-1, img_size, img_size, 1) / 255.0   # normalize
    y = np.array(y)
    return X, y

train_X, train_y = get_data(r"D:\Proj pneumonia\Pneumonia detection using DL\chest_xray\train")
test_X, test_y = get_data(r"D:\Proj pneumonia\Pneumonia detection using DL\chest_xray\test")
val_X, val_y = get_data(r"D:\Proj pneumonia\Pneumonia detection using DL\chest_xray\val")

print("Train Data:", train_X.shape, train_y.shape)
print("Validation Data:", val_X.shape, val_y.shape)
print("Test Data:", test_X.shape, test_y.shape)

# -------------------------------
# Data Augmentation
# -------------------------------
datagen = ImageDataGenerator(
    rotation_range=30,        
    zoom_range=0.2,           
    width_shift_range=0.1,    
    height_shift_range=0.1,   
    horizontal_flip=True,     
    vertical_flip=False       
)
datagen.fit(train_X)

# -------------------------------
# Model Architecture
# -------------------------------
model = Sequential([
    Conv2D(32 , (3,3), strides=1, padding='same', activation='relu', input_shape=(150,150,1)),
    BatchNormalization(),
    MaxPool2D((2,2), strides=2, padding='same'),

    Conv2D(64 , (3,3), strides=1, padding='same', activation='relu'),
    Dropout(0.1),
    BatchNormalization(),
    MaxPool2D((2,2), strides=2, padding='same'),

    Conv2D(64 , (3,3), strides=1, padding='same', activation='relu'),
    BatchNormalization(),
    MaxPool2D((2,2), strides=2, padding='same'),

    Conv2D(128 , (3,3), strides=1, padding='same', activation='relu'),
    Dropout(0.2),
    BatchNormalization(),
    MaxPool2D((2,2), strides=2, padding='same'),

    Conv2D(256 , (3,3), strides=1, padding='same', activation='relu'),
    Dropout(0.2),
    BatchNormalization(),
    MaxPool2D((2,2), strides=2, padding='same'),

    Flatten(),
    Dense(128, activation='relu'),
    Dropout(0.2),
    Dense(1, activation='sigmoid')
])

model.compile(optimizer="rmsprop", loss='binary_crossentropy', metrics=['accuracy'])
model.summary()

# -------------------------------
# Training
# -------------------------------
learning_rate_reduction = ReduceLROnPlateau(monitor='val_accuracy', patience=2, verbose=1, factor=0.3, min_lr=0.000001)

history = model.fit(
    datagen.flow(train_X, train_y, batch_size=32),
    epochs=12,
    validation_data=(val_X, val_y),
    callbacks=[learning_rate_reduction]
)

# -------------------------------
# Plot Training History
# -------------------------------
epochs = range(12)
fig, ax = plt.subplots(1,2, figsize=(20,10))

ax[0].plot(epochs, history.history['accuracy'], 'go-', label='Training Accuracy')
ax[0].plot(epochs, history.history['val_accuracy'], 'ro-', label='Validation Accuracy')
ax[0].set_title('Training & Validation Accuracy')
ax[0].legend()
ax[0].set_xlabel("Epochs")
ax[0].set_ylabel("Accuracy")

ax[1].plot(epochs, history.history['loss'], 'g-o', label='Training Loss')
ax[1].plot(epochs, history.history['val_loss'], 'r-o', label='Validation Loss')
ax[1].set_title('Training & Validation Loss')
ax[1].legend()
ax[1].set_xlabel("Epochs")
ax[1].set_ylabel("Loss")

plt.show()

# -------------------------------
# Evaluation
# -------------------------------
pred_probs = model.predict(test_X)
predictions = (pred_probs > 0.5).astype("int32").reshape(-1)

print("Sample Predictions:", predictions[:15])

print(classification_report(
    test_y, 
    predictions, 
    target_names=['Pneumonia (Class 0)', 'Normal (Class 1)']
))

cm = confusion_matrix(test_y, predictions)
cm = pd.DataFrame(cm, index=['Actual 0 (Pneumonia)', 'Actual 1 (Normal)'], 
                     columns=['Predicted 0 (Pneumonia)', 'Predicted 1 (Normal)'])

plt.figure(figsize=(8,6))
sns.heatmap(cm, cmap="Blues", linecolor='black', linewidth=1,
            annot=True, fmt='')
plt.xlabel("Predicted")
plt.ylabel("Actual")
plt.title("Confusion Matrix Heatmap")
plt.show()

# -------------------------------
# Visualize Correct & Incorrect
# -------------------------------
correct = np.nonzero(predictions == test_y)[0]
incorrect = np.nonzero(predictions != test_y)[0]

plt.figure(figsize=(10, 10))
for i, c in enumerate(correct[:6]):
    plt.subplot(3, 2, i+1)
    plt.xticks([]); plt.yticks([])
    plt.imshow(test_X[c].reshape(150,150), cmap="gray")
    plt.title(f"Pred: {predictions[c]}, Actual: {test_y[c]}")
plt.tight_layout()

plt.figure(figsize=(10, 10))
for i, c in enumerate(incorrect[:6]):
    plt.subplot(3, 2, i+1)
    plt.xticks([]); plt.yticks([])
    plt.imshow(test_X[c].reshape(150,150), cmap="gray")
    plt.title(f"Pred: {predictions[c]}, Actual: {test_y[c]}")
plt.tight_layout()
plt.show()

# -------------------------------
# Save & Reload Model
# -------------------------------
save_path = r"D:\Proj pneumonia\Pneumonia detection using DL\Model\pneumonia_model.h5"
model.save(save_path)
loaded_model = load_model(save_path)
print("✅ Model saved & reloaded successfully!")
