using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class MusicPlayer : MonoBehaviour
{
    public AudioClip music;
    AudioSource audioSource;
    static bool created = false;

    void Awake()
    {
        if (created)
        {
            Destroy(gameObject);
            return;
        }

        created = true;
        DontDestroyOnLoad(gameObject);

        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.clip = music;
        audioSource.loop = true;
        audioSource.volume = 0.85f;
        audioSource.spatialBlend = 0f;   // IMPORTANT: 0 = 2D global audio
        audioSource.Play();
    }
}
